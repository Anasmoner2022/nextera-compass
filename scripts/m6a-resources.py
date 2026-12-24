"""M6A internal review. Offline by default. Pass --refresh for external public GETs."""

import argparse
import csv
import hashlib
import json
import time
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
from http.client import HTTPException
from pathlib import Path
from threading import Semaphore
from urllib.error import HTTPError
from urllib.parse import unquote, urldefrag, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src/content'
REGISTERS = ROOT / 'digital-product/frontend'
OUT = ROOT / 'review/m6a'
OUT.mkdir(parents=True, exist_ok=True)
SNAPSHOT = OUT / 'resource-access.csv'
SECTIONS = OUT / 'resource-sections.csv'


def read_json(name):
    return json.loads((CONTENT / f'{name}.json').read_text(encoding='utf-8'))


def read_rows(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


def save(path, rows):
    with path.open('w', encoding='utf-8', newline='') as out:
        writer = csv.DictWriter(out, rows[0].keys(), lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


core = read_json('sources')
electives = {p['id']: p for part in ['foundations', 'web', 'forum'] for p in read_json('m5/' + part)}
source_urls = {(key, kind): project[kind] if key in core else project[kind]['url']
               for key, project in (core | electives).items() for kind in ['subject', 'audit']}
m4 = read_rows(REGISTERS / 'M4-resources.csv')
m5 = read_rows(REGISTERS / 'M5-resources.csv')
targets = {r['URL'] for r in m4 + m5} | set(source_urls.values())


class SectionScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fragments = set()
        self.lang = ''
        self.text = []
        self.hidden = False

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        if tag in ('script', 'style'):
            self.hidden = True
        if tag == 'html':
            self.lang = props.get('lang', '')
        if props.get('id'):
            self.fragments.add(props['id'])
        if tag == 'a' and props.get('name'):
            self.fragments.add(props['name'])

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.hidden = False

    def handle_data(self, data):
        if not self.hidden:
            self.text.append(data)


def fetch(base, urls, throttle, timeout=12, markers=None):
    """Inspect one response per document. Preserve missing and unconfirmed as different states."""
    with throttle:
        for attempt in range(1, 3):
            status, final, mime, digest, error, lang = '', '', '', '', '', ''
            scan = None
            checked = datetime.now(timezone.utc).isoformat(timespec='seconds')
            try:
                request = Request(base, headers={'User-Agent': 'Mozilla/5.0 (compatible; CompassLinkReview/1.0)'})
                with urlopen(request, timeout=timeout) as response:
                    status, final = str(response.status), response.url
                    mime = response.headers.get_content_type()
                    payload = response.read()
                    if not payload:
                        raise ValueError('Empty response')
                    digest = hashlib.sha256(payload).hexdigest()
                    if mime == 'text/html':
                        html = SectionScan()
                        html.feed(payload.decode(response.headers.get_content_charset() or 'utf-8', 'replace'))
                        html.close()
                        scan, lang = html.fragments, html.lang
                break
            except HTTPError as exc:
                status, final, error = str(exc.code), exc.url, str(exc.reason)
                if exc.code < 500 and exc.code != 408:
                    break
            except (OSError, ValueError, EOFError, HTTPException) as exc:
                error = str(exc)
            if attempt < 2:
                time.sleep(1)
        time.sleep(0.12)
    result = []
    for url in urls:
        anchor = unquote(urldefrag(url).fragment)
        access = ('Missing' if status in {'404', '410'} else
                  'Unconfirmed' if error or status != '200' else 'Returned')
        fragment = ('No fragment' if not anchor else
                    'Unconfirmed' if scan is None else
                    'Matched' if anchor in scan else 'Absent in static HTML')
        result.append({'URL': url, 'Checked UTC': checked, 'Attempts': attempt, 'HTTP': status,
                       'Access': access, 'Final document': final, 'Media type': mime,
                       'HTML language': lang, 'Fragment': fragment, 'Detail': error,
                       'Response SHA256': digest})
        if markers:
            body = ' '.join(' '.join(html.text).casefold().split()) if scan is not None else ''
            missing = [term for term in markers if term.casefold() not in body]
            result[-1].update({'Search markers': join(markers), 'Not located': join(missing),
                               'Marker check': 'Unconfirmed' if not body else 'Inspect' if missing else 'Located'})
    return result


def refresh():
    by_document = defaultdict(list)
    per_host = defaultdict(lambda: Semaphore(2))
    for url in sorted(targets):
        assert url.startswith('https://')
        by_document[urldefrag(url).url].append(url)
    with ThreadPoolExecutor(max_workers=6) as pool:
        futures = [pool.submit(fetch, base, urls, per_host[urlsplit(base).hostname])
                   for base, urls in by_document.items()]
        rows = [row for job in futures for row in job.result()]
    save(SNAPSHOT, rows)


def retry():
    """Try unconfirmed documents separately at lower concurrency, retaining the first-pass errors."""
    rows = read_rows(SNAPSHOT)
    unchecked = defaultdict(list)
    for row in rows:
        if row['Access'] == 'Unconfirmed' and row['URL'] in targets:
            unchecked[urldefrag(row['URL']).url].append(row)
    for base, pending in unchecked.items():
        for old, new in zip(pending, fetch(base, [r['URL'] for r in pending], Semaphore(1), 25)):
            new['Attempts'] += int(old['Attempts'])
            new['Detail'] = ' | '.join(filter(None, [f"Earlier {old['Attempts']} attempts · {old['Detail']}",
                                                    new['Detail']]))
            old.update(new)
    save(SNAPSHOT, rows)


def join(items):
    return ' | '.join(items) or 'None listed'


def split(items):
    return [] if items == 'None listed' else items.split(' | ')


# Search narrow title or phrase markers on HTML documents without a supplied fragment.
# Markers locate text only. A contents link can match, so editorial review is still required.
markers = {
    'P01:go-test': ['TestHelloName', 'TestHelloEmpty', 'go test'],
    'P02:hash-model': ['Hashing with Chaining', 'Figure 5.1'],
    'P03:tcp-handshake': ['SYN', 'ACK'],
    'P07A:fifo-queue': ['Formal Definition'],
    'P07B:cell-connectivity': ['connected graph', 'Definition'],
    'P07B:recursive-cases': ['recursion', 'Definition', 'Note'],
    'P07B:lifo-stack': ['Formal Definition'],
    'P07B:choice-tree': ['Tracing down and back', 'Choose-explore-unchoose'],
    'P07B:bound-example': ['shortest route'],
    'P07B:optimization-goal': ['optimization problem', 'Definition', 'Note'],
    'P07B:growth-model': ['Mathematical models', 'Memory usage'],
    'P08B:entry-sort': ['insertion sort', 'Definition', 'Note'],
    'P08B:merge-growth': ['merge sort', 'Definition', 'time'],
    'P08B:directory-dfs': ['depth-first search', 'Definition', 'Note'],
    'P09:graph-terms': ['Graph Definition', 'Handshake Lemma', 'Graph Theory Definitions'],
    'P09:graph-storage': ['Graph representation'],
    'P10:bind-values': ['parameter', 'placeholder'],
    'P10:go-pool': ['Setting connection pool properties'],
    'PG-01': ['For', 'loop'],
    'PS-06': ['Using loop invariants', 'Termination'],
    'DS-06': ['tree', 'Definition'],
    'DS-08': ['linked list', 'Definition'],
    'AL-02': ['search', 'Definition'],
    'AL-08': ['greedy algorithm', 'Definition'],
    'DM-01': ['Operations On Sets'],
    'DM-02': ['Describing Functions'],
    'DM-04': ['Truth Tables', 'Logical Equivalence'],
    'DM-07': ['additive', 'multiplicative'],
    'PE-06': ['What is PRIMM'],
    'AI-08': ['Treat AI Inputs Carefully'],
    'OPT-01 · reading 1': ['Basic Merge Conflicts'],
    'OPT-01 · reading 2': ['Fetching and Pulling', 'Pushing to Your Remotes'],
    'OPT-12 · reading 1': ['8 Golden Rules of Interface Design'],
    'CE-01': ['Create a branch', 'Create a pull request'],
    'CE-03': ['EXPLAIN Basics'],
    'CE-04': ['services', 'networks', 'volumes'],
    'CE-05': ['The structure of an evaluation', 'trial', 'outcome'],
    'CE-06': ['what the project does', 'help'],
}


def check_sections():
    by_url = {}
    per_host = defaultdict(lambda: Semaphore(2))
    for key, r in assignments.items():
        url = r['URL']
        if '#' in url or url.endswith('.pdf') or url in by_url:
            continue
        context = r.get('Source context', r.get('Context'))
        by_url[url] = markers.get(key) or markers[context]
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(fetch, url, [url], per_host[urlsplit(url).hostname], markers=terms)
                for url, terms in by_url.items()]
        save(SECTIONS, [job.result()[0] for job in jobs])


projects = {p['id']: p for p in read_json('inventory')['projects']}
extensions = {e['id']: e for e in read_json('m5/career')['extensions']}
holds = {p for p, record in electives.items() if record['compatibility'] != 'Compatible'}
groups = {g['Group ID']: g for g in read_rows(REGISTERS / 'M4-crosswalk.csv')}
topics = {f"{cp['id']} · topic {i}": topic for cp in read_json('m4/checkpoints')
          for i, topic in enumerate(cp['topics'], 1)}
readings = {f"{p}:{r['id']}": r for p in core
            for r in read_json('p03' if p == 'P03' else f'core/{p}')['resources']}
supplements = {f"{r['group']} · {r['section']}": r
               for name in ['readings', 'problem-readings', 'practice-readings']
               for r in read_json(f'm4/{name}')}
options = {f'{p} · reading {i}': r for p, item in (electives | extensions).items()
           for i, r in enumerate(item['resources'] if p in electives else [item['reading']], 1)}
originals = readings | supplements | options
assignments = {r['Assignment']: r for r in m4 + m5}


def validate():
    """Check that the earlier milestone registers still match the current teaching material."""
    assert not set(core).intersection(electives) and projects.keys() == (core | electives).keys()
    assert len(source_urls) == len(set(source_urls.values())) == 58
    assert holds == {'OPT-11', 'OPT-13', 'OPT-16'}
    assert len(groups) == 138 and len(topics) == 61
    assert (len(readings), len(supplements), len(options)) == (123, 29, 41)
    assert len(assignments) == len(m4 + m5) == 193 and assignments.keys() == originals.keys()
    assert all(r['minutes'] is None for r in readings.values())
    for key, r in assignments.items():
        original = originals[key]
        for field in ('Title', 'Section', 'URL', 'Publisher'):
            assert original[field.lower()] == r[field], (key, field)
        priority = original.get('priority', original.get('kind', 'Reference'))
        if key in options:
            context = r['Context']
            assert key.startswith(context + ' · ') and r['Priority'] == priority
            if context in electives:
                assert r['Group context'] == original['group'] in groups
                assert (r['Learning focus'], r['Related activity']) == (original['focus'], original['why'])
            else:
                assert r['Group context'] == join(extensions[context]['groups'])
                assert (r['Learning focus'], r['Related activity']) == (
                    extensions[context]['outcome'], extensions[context]['exercise'])
        else:
            assert (r['Reading focus'], r['Why this section'], r['Priority in context']) == (
                original['level'], original['why'], priority)
            assert set(split(r['Knowledge links'])) == {
                g for g, rec in groups.items() if key in split(rec['Resources in register'])}
    # Retain all project assignments, including references folded by exact URL in Knowledge.
    folded = defaultdict(list)
    notes = read_json('m4/foundations') | read_json('m4/applied')
    assert groups.keys() == notes.keys()
    for group, rec in groups.items():
        note = notes[group]
        assert (rec['Concept'], rec['Evidence prompt']) == (note['title'], note['evidence'])
        by_url = {}
        for key in note['readings']:
            url = readings[key]['url']
            if url in by_url:
                folded[by_url[url]].append(group + ' · ' + key)
            else:
                by_url[url] = key
        expected = set(by_url.values()) | {k for k, r in supplements.items() if r['group'] == group}
        assert expected == set(split(rec['Resources in register'])), group
    teaching = read_rows(REGISTERS / 'M4-teaching.csv')
    assert len(teaching) == len(topics) * 2
    for label, t in topics.items():
        checks = [r for r in teaching if r['Topic'] == label]
        assert {r['Path'] for r in checks} == {'A', 'B'}
        linked = {r['Assignment'] for r in m4 if label in split(r['Checkpoint links'])}
        if t['reading']:
            assert linked == {t['reading']}
        else:
            assert linked and all(k in supplements and supplements[k]['group'] in t['groups'] for k in linked)
        for r in checks:
            assert set(split(r['Resources in register'])) == linked
            assert (r['Concept'], r['Expected activity at checkpoint'], r['Evidence for rehearsal'],
                    r['Common groups']) == (t['title'], t['depth'], t['evidence'], join(t['groups']))
    return folded


def source_rows(access):
    reports = []
    for (key, kind), url in source_urls.items():
        project = projects[key]
        status = access[url]
        subject = kind == 'subject'
        assert url.startswith('https://raw.githubusercontent.com/01-edu/public/master/subjects/')
        assert ('/audit/' in url) == (not subject)
        if key in core:
            data = core[key]
            summary = data['requirements' if subject else 'review']
            issue = data['conflict']
            guidance = 'Compare the NextEra minimum with the applicable campus text.'
        else:
            data = electives[key]
            summary = data[kind]['summary']
            issue, guidance = data['reason'], data['defer']
        hold = key in holds
        decision = ('Obtain the campus subject and revision. Verify tools, constraints and required behavior.'
                    if subject else
                    'Obtain the campus audit and revision separately. Verify tests, submission rules and local interpretation.')
        reports.append({
            'Project': key, 'Title': project['title'], '01Edu classification': project['official'],
            'NextEra role': project['role'], 'Document': kind, 'URL': url, 'Public branch': 'master · mutable',
            'Checked UTC': status['Checked UTC'], 'HTTP': status['HTTP'], 'Access': status['Access'],
            'Response SHA256': status['Response SHA256'], 'Prior draft public summary': summary,
            'Distinction or conflict': issue,
            'Recommendation': 'Hold · browsing available' if hold else (
                'Optional · no specific hold recorded' if key in electives else 'Core path rules unchanged'),
            'Owner review': guidance, 'Campus copy': 'Unavailable', 'Campus revision': 'Unknown',
            'Campus applicability': 'Pending', 'Independent campus decision': decision,
            'Reviewer': 'Campus subject lead and NextEra owner' if subject else 'Campus audit lead and NextEra owner',
            'Guide': f"/projects/{project['slug']}/", 'Editorial decision': 'Draft · pending',
        })
    return reports


def placements(folded):
    result = []
    for r in m4:
        key = r['Assignment']
        for group in split(r['Knowledge links']):
            g = groups[group]
            priority = [assignments[k]['Priority in context'] for k in split(g['Resources in register'])]
            flags = []
            if 'Essential' not in priority:
                flags.append('No Essential in group · check shortest route or prior knowledge')
            if g['Scope'] != 'Common':
                flags.append('Respect path scope and separate branch depth')
            if len(split(r['Knowledge links'])) > 1:
                flags.append('Check contribution to this specific group')
            result.append({
                'Assignment': key, 'Placement': 'Knowledge', 'Target': group, 'Concept': g['Concept'],
                'Groups': group, 'Scope': g['Scope'], 'Target activity': g['Minimum by activity'],
                'Branch depth': g['Additional branch work'], 'Evidence prompt': g['Evidence prompt'],
                'Reading priority': r['Priority in context'], 'Reading focus': r['Reading focus'],
                'Review': join(flags) if flags else 'Compare the assigned section with the activity and evidence',
                'Same URL folded here': join(f for f in folded[key] if f.startswith(group + ' · ')),
                'Local page': f'/knowledge/{group}/',
            })
        for label in split(r['Checkpoint links']):
            t = topics[label]
            flags = []
            if r['Priority in context'] != 'Essential':
                flags.append('Provide a preparation route independent of optional reading')
            if r['Branch of project'] in ('A', 'B'):
                flags.append('Teach the common concept independently of branch work')
            if set(t['groups']).isdisjoint(split(r['Knowledge links'])):
                flags.append('Indirect · no group in common with Knowledge placement')
            cp, index = label.split(' · topic ')
            result.append({
                'Assignment': key, 'Placement': 'Checkpoint', 'Target': label, 'Concept': t['title'],
                'Groups': join(t['groups']), 'Scope': 'Common · both paths', 'Target activity': t['depth'],
                'Branch depth': 'None', 'Evidence prompt': t['evidence'],
                'Reading priority': r['Priority in context'], 'Reading focus': r['Reading focus'],
                'Review': join(flags) if flags else 'Verify independent rehearsal before the checkpoint',
                'Same URL folded here': 'None listed', 'Local page': f'/checkpoints/{cp}/#topic-{index}',
            })
    assert Counter(r['Placement'] for r in result) == {'Knowledge': 255, 'Checkpoint': 63}
    return result


editor_notes = {
    'P01:go-fields': 'For CP01 compare a boundary trace with the documented whitespace behavior.',
    'P01:go-test': 'For CP01 check that the example supports defect tracing, beyond running a test.',
    'P01:slice-alias': 'For CP06 check aggregate copy cost across resizes. Supply a focused alternative if needed.',
    'P02:go-methods': 'For CP02 check that receiver examples extend to predicting a shared mutation.',
    'P02:go-test': 'Ask how a test could be wrong. The demonstration alone cannot establish AI-07 critique.',
    'P03:http-flow': 'NW-11 needs a separate check of layers, devices and performance. Replace or supplement the HTTP example if insufficient.',
    'P03:network-tools': 'Check the required DevTools comparison independently of this Recommended walkthrough.',
    'P03:go-recorder': 'Verify both a success and a rejection, including the status and body. Review each of the six group uses separately.',
    'P04:form-http': 'Check CP04 response status and body differences beyond action and method.',
    'P05:docker-image': 'Use the concepts with an approved Go example. The article uses Node.js and delegates execution to another guide.',
    'P05:docker-layers': 'Check that the example transfers to a Go build without requiring student JavaScript.',
    'P06:map-concurrency': 'Review BE-09 cancellation and request isolation separately from shared map access.',
    'P06:json-codec': 'Verify that decoding supports each of the seven group uses. Check encoding and failure paths separately.',
    'P07B:growth-model': 'Limit early common practice to the checkpoint activity. Keep branch analysis depth separate.',
    'P07B:recursive-cases': 'Separate CP05 common explanation from branch implementation practice.',
    'P07B:optimization-goal': 'Check CP10 greedy choice and counterexample practice. A definition of optimization alone is insufficient.',
    'P08B:entry-sort': 'Check a trace and implementation beyond the dictionary definition, for both paths.',
    'P09:flow-basics': 'Limit the reference to capacity and conservation. Check transfer to a turn without adding a max-flow implementation.',
    'P10:password-storage': 'Keep approved one-way password hashing in the core minimum regardless of public bonus wording.',
    'P10:normal-forms': 'Check the archived product context against the approved normal-form depth and the Forum schema.',
    'P10:bind-values': 'For CP12 verify the additional controls separately. Parameter binding addresses only part of this topic.',
    'P10:permissions': 'Review authentication separately from authorization for CP12.',
    'PG-01 · For · first example': 'Inspect the live lesson with a keyboard. Verify access to the existing Go specification alternative.',
    'PS-01': 'Check the slide reading order and offer an accessible text route if needed.',
    'PE-06': 'Check independent transfer to a new task. The PRIMM teaching model alone cannot demonstrate L5 performance.',
    'OPT-03': 'Verify toolchain and memory-lifecycle evidence beyond the two manual sections.',
    'OPT-09': 'Verify response headers and file content even if the Recommended test example is skipped.',
    'OPT-11': 'Hold. Verify provider access, cost, terms and campus acceptance of markers without student JavaScript.',
    'OPT-12': 'Check access to the eight rules and separate required outside-user evidence from optional reading.',
    'OPT-13': 'Hold. Confirm labeled suggestions and keyboard behavior without student JavaScript.',
    'OPT-14': 'Compare provider-specific prerequisites and callback handling. Keep local login evidence separate.',
    'OPT-16': 'Hold. Preserve one-way hashing. Confirm the wording and review support for TLS and rate limiting separately.',
    'CE-01': 'Compare the conflict evidence with OPT-01 before assigning duplicate practice.',
    'CE-02': 'Check that the operation example supports a contract and failure case for the chosen API.',
    'CE-03': 'Separate PostgreSQL plan terminology from the core SQLite exercise.',
    'CE-04': 'Check the Compose concepts against the extension activity and keep core Docker evidence distinct.',
    'CE-05': 'Check evaluation concepts against the optional exercise and preserve privacy and AI restrictions.',
    'CE-06': 'Reuse prior README evidence and check the extension adds an independent handoff.',
}


def accessibility(status, r):
    if status['Access'] != 'Returned':
        return 'Pending · retest on the intended network and identify an accessible substitute'
    if status['Media type'] == 'application/pdf':
        return 'Pending · check PDF page navigation, reading order, reflow and a text equivalent'
    checks = ['keyboard navigation', 'reflow']
    if not status['HTML language']:
        checks.append('missing HTML language declaration')
    if any(x in r['URL'] for x in ('discrete.openmathbooks', 'algs4.', 'opendatastructures', 'csail.',
                                  'cp-algorithms', 'job_shop', 'git-scm', 'cs50.', 'devtools', 'stanford.')):
        checks.append('nonvisual equivalents for figures or notation')
    if any(x in r['URL'] for x in ('go.dev', 'man7.org', 'sqlite.org', 'docker.com', 'manpages.')):
        checks.append('code or command blocks at high zoom')
    return 'Pending · ' + ', '.join(checks)


def resource_rows(access, places, sections):
    # Manual locator evidence for RC1 only. Retain the independent HTTP/HTML observations.
    observed = {
        'https://go.dev/tour/flowcontrol/1': 'Chromium 151 · For lesson 1 of 14 and first example visible',
        'https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1238/lectures/03-decomposition/lecture.pdf#page=28':
            'Chromium 156 · page 28 of 60 · Top Down strategy',
    }
    result = []
    by_url, by_document = defaultdict(list), defaultdict(list)
    for key, r in assignments.items():
        by_url[r['URL']].append(key)
        by_document[urldefrag(r['URL']).url].append(key)
    for key, r in assignments.items():
        url = r['URL']
        status = access[url]
        linked = [row for row in places if row['Assignment'] == key]
        context = r.get('Source context', r.get('Context'))
        priority = r.get('Priority in context', r.get('Priority'))
        detail = originals[key]
        if key in readings:
            category, kind, language = 'Core guide', detail['format'], detail['language']
            local = r['Project reading'].replace('http://127.0.0.1:4321', '')
            evidence, basis = detail['evidence'], 'Assignment'
        elif key in supplements:
            category = 'Knowledge supplement'
            language = 'English · review inference'
            host = urlsplit(url).hostname
            kind = ('Dictionary' if host == 'xlinux.nist.gov' else
                    'Book' if host in ('discrete.openmathbooks.org', 'faculty.washington.edu') else
                    'Course notes' if host.endswith('.edu') or '/tour/' in url else
                    'Article' if '/blog/' in url else 'Documentation or guidance') + ' · review inference'
            local = f'/knowledge/{context}/'
            evidence, basis = groups[context]['Evidence prompt'], 'Parent Knowledge group'
        else:
            category = 'Elective' if context in electives else 'Career extension'
            kind, language = r['Type'], r['Language'] + ' · M5 register'
            local = r['Local page'].replace('http://127.0.0.1:4321', '')
            evidence, basis = (electives.get(context) or extensions[context])['evidence'], 'Parent activity'
        same_url = [k for k in by_url[url] if k != key]
        other_sections = [k for k in by_document[urldefrag(url).url] if assignments[k]['URL'] != url]
        flags = []
        if status['Access'] != 'Returned' or status['Fragment'] == 'Absent in static HTML':
            flags.append('Retest and replace if unresolved')
        if int(status['Attempts']) > 1:
            flags.append('Intermittent delivery · check fallback')
        if status['Fragment'] != 'Matched' and url not in observed:
            flags.append('Locate the named section manually')
        if url in sections and sections[url]['Marker check'] != 'Located' and url not in observed:
            flags.append('Static text unconfirmed · verify in browser')
        if context in holds:
            flags.append('Recommendation hold')
        if priority in ('Reference', 'Alternative'):
            flags.append('Confirm priority vocabulary against §9.3')
        if same_url:
            flags.append('Check reuse before repeating practice')
        if any('No Essential' in p['Review'] for p in linked):
            flags.append('Group without Essential route')
        if any('Indirect' in p['Review'] for p in linked):
            flags.append('Indirect checkpoint link')
        if r.get('Branch of project') in ('A', 'B') and r['Checkpoint links'] != 'None listed':
            flags.append('Separate branch depth from common rehearsal')
        if context in extensions:
            flags.append('Group links belong to parent only')
        default_action = ('Check the assigned definition against an independent application or explanation.'
                          if 'nist.gov/' in url else
                          'Verify that the named section supports the stated focus and evidence at this depth.')
        result.append({
            'Assignment': key, 'Category': category, 'Context': context,
            'Scope': r.get('Branch of project', 'Optional · after Forum and core evidence' if context in extensions else 'Elective only'),
            'Priority in context': priority, 'Publisher': r['Publisher'], 'Type': kind,
            'Language': language, 'Title': r['Title'], 'Section': r['Section'], 'URL': url,
            'HTTP': status['HTTP'], 'Access': status['Access'], 'Checked UTC': status['Checked UTC'],
            'Static section locator': status['Fragment'],
            'Unanchored HTML text': sections[url]['Marker check'] if url in sections else 'Outside text scan',
            'RC1 rendered check 2026-12-23 22:38 UTC': observed.get(url, 'Outside rendered spot check'),
            'Accessibility review': accessibility(status, r),
            'Reason or activity': r.get('Why this section', r.get('Related activity')),
            'Depth or intended activity': r.get('Reading focus', r.get('Learning focus')),
            'Evidence level': basis, 'Expected evidence': evidence,
            'Knowledge placements': r.get('Knowledge links', 'No M4 placement'),
            'Checkpoint placements': r.get('Checkpoint links', 'No M4 placement'),
            'Optional group context': r.get('Group context', 'None'),
            'Optional mapping basis': r.get('Mapping basis', 'None'),
            'Other assignments at exact URL': join(same_url),
            'Other URLs in same document': join(other_sections),
            'Specific flags': join(flags), 'Review action': editor_notes.get(key, editor_notes.get(context, default_action)),
            'Study effort': 'Unknown · measure first use, practice and repeat separately',
            'Reviewer': 'Academic owner, accessibility reviewer and timing lead',
            'Status': 'Draft · section fit, depth and evidence pending',
            'Prior check': r['Access checked'], 'Local page': local,
        })
    assert Counter(row['Category'] for row in result) == {
        'Core guide': 123, 'Knowledge supplement': 29, 'Elective': 35, 'Career extension': 6}
    assert all(all(value is not None for value in row.values()) for row in result)
    print('Assignments', len(result), 'URLs', len(by_url), 'documents', len(by_document))
    print('Repeated URLs', sum(len(v) > 1 for v in by_url.values()), 'priorities',
          Counter(r['Priority in context'] for r in result))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--refresh', action='store_true', help='Fetch public documents and replace the access snapshot')
    parser.add_argument('--retry', action='store_true', help='Recheck unconfirmed URLs sequentially')
    parser.add_argument('--sections', action='store_true', help='Check text markers on unanchored HTML readings')
    args = parser.parse_args()
    if args.refresh:
        refresh()
    if args.retry:
        retry()
    if args.sections:
        check_sections()
    access = {r['URL']: r for r in read_rows(SNAPSHOT)}
    assert targets == access.keys(), 'Refresh the access register after changing an assignment URL.'
    sections = {r['URL']: r for r in read_rows(SECTIONS)}
    assert sections.keys() == {r['URL'] for r in m4 + m5 if '#' not in r['URL'] and not r['URL'].endswith('.pdf')}
    folded = validate()
    places = placements(folded)
    resources = resource_rows(access, places, sections)
    save(OUT / 'sources.csv', source_rows(access))
    save(OUT / 'resource-placements.csv', places)
    save(OUT / 'resources.csv', resources)
    print(len(access), Counter((r['Access'], r['Fragment']) for r in access.values()))
    print('Unanchored HTML', Counter(r['Marker check'] for r in sections.values()))
    print('Placements', Counter(r['Placement'] for r in places), 'Public sources', len(source_urls))


if __name__ == '__main__':
    main()
