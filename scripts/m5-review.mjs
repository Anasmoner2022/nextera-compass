// Run from the workspace root with node scripts/m5-review.mjs.
// The review date records the manual M5 source pass. Regeneration does not recheck links.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = name => JSON.parse(readFileSync('src/content/' + name + '.json', 'utf8'));
const { projects } = read('inventory');
const catalog = read('catalog');
const electives = ['foundations', 'web', 'forum'].flatMap(name => read('m5/' + name));
const { extensions, roles, upgrades } = read('m5/career');

const prefix = 'digital-product/frontend/M5-';
const local = 'http://127.0.0.1:4321';
const reviewed = '2026-12-23';
const draft = 'Draft · editorial review pending';
const postForum = 'Consider optional extensions only after reporting Forum completion and the required foundation evidence. Protect the next phase.';
const project = id => projects.find(p => p.id === id);
const projectURL = id => local + '/projects/' + project(id).slug + '/';
const careerURL = slug => local + '/career/' + slug + '/';
const join = items => items.join(' | ');
const hourRange = range => range.join('–') + ' h';
const ce = id => extensions.find(e => e.id === id);
const readingKey = (id, i) => id + ' · reading ' + (i + 1);
const link = (name, url) => '[' + name.replace(/[<>]/g, ch => ch === '<' ? '&lt;' : '&gt;')
  .replace(/([\[\]\\])/g, '\\$1') + '](' + url.replaceAll('(', '%28').replaceAll(')', '%29') + ')';

function csv(name, rows) {
  function field(value) {
    const raw = String(value ?? '—');
    const literal = /^\s*[=+@-]/.test(raw) ? "'" + raw : raw;
    return '"' + literal.replaceAll('"','""') + '"';
  }
  const cols = [...new Set(rows.flatMap(row => Object.keys(row)))];
  const lines = [cols, ...rows.map(row => cols.map(k => row[k]))];
  writeFileSync(prefix + name + '.csv', '\uFEFF' + lines.map(row => row.map(field).join(',')).join('\r\n') + '\r\n');
  console.log(name, rows.length);
}

const sources = [];
const resources = [];
const traceability = [];
const notes = [
  '# M5 · Source and compatibility review',
  '',
  '23 December 2026 · Draft. Public subjects and audits were checked separately on the 01Edu public master branch. These mutable links identify the reviewed public documents. Each campus copy, revision and its applicability remain unconfirmed. Editorial suitability and study time are pending for every section.',
  '',
  'Compare the [source summaries](M5-sources.csv), [reading sections](M5-resources.csv) and [requirement traceability](M5-traceability.csv). Any local answers are private self-reports. A public source or reading provides no official clearance.',
  '',
  '## Technology decisions',
  '',
  'Phase 1 student work excludes JavaScript. Keep the full subject intact. If an applicable requirement needs JavaScript, defer that elective until after the JavaScript piscine. Keep unresolved cases out of personalized recommendations. Browsing remains available.',
  '',
  ...electives.filter(e => e.compatibility !== 'Compatible').map(e =>
    '- **' + e.id + ' · ' + project(e.id).title + '** · ' + e.defer),
  '',
  '## Electives',
  '',
  'The official classification and NextEra role are separate. All elective estimates exclude the variable peer audit and are additional to the core schedule.',
];

function reading(id, index, page, r, extension) {
  const row = {
    Assignment: readingKey(id, index), Context: id, 'Local page': page,
    Publisher: r.publisher, Title: r.title, Section: r.section, URL: r.url, Language: 'English',
    Priority: r.kind ?? 'Reference',
    Type: r.type ?? ({'CE-02': 'Specification', 'CE-05': 'Article'}[id] ?? 'Documentation'),
    'Group context': r.group ?? join(extension.groups),
    'Mapping basis': r.group ? 'Reading' : 'Parent extension only',
    'Learning focus': r.focus ?? extension.outcome,
    'Related activity': r.why ?? extension.exercise,
    'Access checked': reviewed, 'Study time': 'Pending review', Status: draft
  };
  resources.push(row);
  notes.push('- ' + row.Priority + ' · ' + link(r.publisher + ' · ' + r.section, r.url));
  return row.Assignment;
}

for (const e of electives) {
  const p = project(e.id);
  const info = catalog.find(c => c.id === e.id);
  const page = projectURL(e.id);
  assert.equal(p.role, 'Elective');
  for (const name of ['subject', 'audit']) {
    const source = e[name];
    assert.ok(source.url?.startsWith('https://raw.githubusercontent.com/01-edu/public/master/subjects/'));
    sources.push({
      Project: e.id, Title: p.title, Document: name, URL: source.url, Access: 'Public', Branch: 'master',
      'Access checked': reviewed, 'Public review summary': source.summary,
      'Campus copy': 'Unavailable for this review', 'Campus revision': 'Unknown', 'Campus applicability': 'Pending',
      'Official classification': p.official, 'NextEra role': p.role, Compatibility: e.compatibility,
      Reason: e.reason, 'When to defer': e.defer, 'Local page': page, Status: draft
    });
  }
  notes.push('', '### ' + e.id + ' · ' + p.title, '',
    [link('Public subject', e.subject.url), link('Public audit', e.audit.url), link('Draft guide', page)].join(' · '),
    '', '**' + e.compatibility + '** · ' + e.reason, '');
  traceability.push({
    'Master reference': '§§3, 5, 9.2', Category: 'Elective', Key: e.id, Title: p.title,
    'Local page': page, 'Official classification': p.official, 'NextEra role or scope': p.role,
    Language: p.language, 'Team size': p.team, 'Official weeks': p.weeks,
    'Additional focused work': hourRange(info.extraHours), 'Time condition': 'Outside the core budget. Reserve additional time for review and peer audit.',
    Prerequisite: info.prerequisite, 'Foundation or prior work': e.prior,
    'Purpose or role focus': info.summary, 'Added outcomes or gaps': join(e.minimum), Groups: join(e.groups),
    'Independent practice': e.exercise, Evidence: e.evidence, 'Review prompt': e.question,
    'Optional depth or portfolio idea': e.recommended, Pitfall: e.pitfall, 'Limit or exclusion': e.exclude,
    'When useful': e.worth, 'When to defer': e.defer, Compatibility: e.compatibility, 'Compatibility note': e.reason,
    'Public subject': e.subject.url, 'Public audit': e.audit.url, 'Campus applicability': 'Pending',
    'Reading keys': join(e.resources.map((r, i) => reading(e.id, i, page, r))), Status: draft
  });
}

const pathway = extensions.filter(e => e.id !== 'CE-05');
const total = [0, 1].map(i => pathway.reduce((sum, e) => sum + e.hours[i], 0));
assert.deepEqual(total, [46, 66]);
notes.push('', '## Career extension readings', '',
  'The optional backend selection of CE-01 through CE-04 plus CE-06 adds ' + hourRange(total) +
  '. CE-05 is separate at ' + hourRange(ce('CE-05').hours) + '. ' + postForum, '',
  'Each section supports the named activity. The group links apply to the extension as a whole. No extension is required for graduation or progression.');
for (const e of extensions) {
  const page = careerURL(e.id);
  notes.push('', '### ' + e.id + ' · ' + e.title, '', link('Extension activity', page) + ' · ' + hourRange(e.hours), '');
  traceability.push({
    'Master reference': '§8', Category: 'Career extension', Key: e.id, Title: e.title,
    'Local page': page, 'NextEra role or scope': e.id === 'CE-05' ? 'Separate optional AI integration' : 'Optional backend selection',
    'Additional focused work': hourRange(e.hours), 'Time condition': 'Additional pilot estimate. Choose according to gap and spare time.',
    Prerequisite: postForum, 'Added outcomes or gaps': e.outcome, Groups: join(e.groups),
    'Independent practice': e.exercise, Evidence: e.evidence, 'Review prompt': e.question,
    'Reading keys': reading(e.id, 0, page, e.reading, e),
    'Linked core projects': join(e.projects), Status: draft
  });
}
for (const r of roles) {
  traceability.push({
    'Master reference': '§§8, 9.1', Category: 'Role profile', Key: r.slug, Title: r.title,
    'Local page': careerURL(r.slug), 'NextEra role or scope': r.kind,
    'Time condition': 'Browse anytime. Optional work estimated separately.',
    'Foundation or prior work': r.foundation, 'Purpose or role focus': r.pitch,
    'Added outcomes or gaps': r.gap, Evidence: r.evidence,
    'Optional depth or portfolio idea': r.portfolio, 'Limit or exclusion': r.limit,
    'Linked core projects': join(r.projects), 'Optional extensions': join(r.extensions), Status: draft
  });
}
for (const u of upgrades) {
  traceability.push({
    'Master reference': '§8', Category: 'Project upgrade', Key: u.project, Title: u.title,
    'Local page': local + '/career/#upgrade-' + u.project, 'NextEra role or scope': 'Optional portfolio idea',
    'Time condition': 'No separate time approved. Refer to the selected extension.',
    Prerequisite: postForum, 'Foundation or prior work': project(u.project).title,
    'Optional depth or portfolio idea': u.idea, 'Linked core projects': u.project,
    'Optional extensions': u.extension, Status: draft
  });
}

assert.deepEqual([electives.length, extensions.length, roles.length, upgrades.length], [18, 6, 8, 11]);
assert.equal(new Set(sources.map(r => r.URL)).size, 36);
assert.equal(new Set(resources.map(r => r.Assignment)).size, 41);
assert.equal(new Set(traceability.map(r => r['Local page'])).size, 43);
csv('traceability', traceability);
csv('sources', sources);
csv('resources', resources);
writeFileSync(prefix + 'sources.md', notes.join('\n') + '\n');
