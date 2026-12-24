// Offline M6A review of the existing model. Run from the repository root.
// --master FILE reconciles the original tables. --check leaves evidence untouched.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const out = 'review/m6a/';
const check = process.argv.includes('--check');
const masterIndex = process.argv.indexOf('--master');
const text = path => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
const digest = s => createHash('sha256').update(s).digest('hex');
const list = a => a.join(' | ') || '—';
const sorted = a => [...a].sort();
const unique = a => [...new Set(a)];
const numbered = (prefix, n) => prefix + String(n).padStart(2, '0');
const claim = (a, b, label) => assert.equal(JSON.stringify(a), JSON.stringify(b), label);
function csv(name, rows) {
  const cell = value => {
    const t = String(value);
    return '"' + (/^[+=@-]/.test(t) ? "'" : '') + t.replaceAll('"', '""') + '"';
  };
  const lines = [Object.keys(rows[0]), ...rows.map(r => Object.values(r))];
  const body = lines.map(row => row.map(cell).join(',')).join('\n') + '\n';
  const file = out + 'education-' + name + '.csv';
  if (check) assert.ok(text(file) === body, 'Stale audit record ' + file);
  else writeFileSync(file, '\uFEFF' + body.replaceAll('\n', '\r\n'));
  console.log(file, rows.length);
}
if (!check) mkdirSync(out, {recursive:true});
const server = await createServer({configFile:false, logLevel:'error',
  server:{middlewareMode:true, watch:null, hmr:false}, appType:'custom'});
try {
  const load = name => server.ssrLoadModule('/src/lib/' + name + '.ts');
  const {knowledge, byGroup, guideLinks} = await load('knowledge');
  const {checkpoints, months} = await load('checkpoints');
  const {paths, groups} = await load('inventory');
  const {catalog} = await load('catalog');
  const {electives} = await load('electives');
  const {roles, extensions, total, upgrades} = await load('career');
  const {domains} = await load('requirements');
  const {bridge, forumCheck} = await load('advice');

  // Canonical arrays preserve order. No individual outcome or score is generated.
  const tables = [
    catalog.map(p => [p.id,p.slug,p.official,p.role,p.language,p.team,String(p.weeks)]),
    catalog.filter(p=>p.extraHours).map(p => [p.id,p.extraHours.join('–')]),
    domains.map(d => [d.name,d.id,String(d.count)]),
    knowledge.map(g => [g.id,g.original,g.owner]),
    checkpoints.map(c => [c.id,String(c.week),c.scope,c.refs]),
    extensions.map(e => [e.id,e.hours.join('–')]),
  ];
  if (masterIndex >= 0) {
    const master = text(process.argv[masterIndex+1]);
    assert.equal(digest(master),'e9b484c1a09a17beb80e1a3cb8a0456b2c04c9bdb7114667739662ef8a9f9752','Master revision has changed');
    const rows = master.split('\n').filter(l=>l.startsWith('| ')).map(l=>l.split('|').slice(1,-1).map(t=>t.trim()));
    const expected = [
      rows.filter(r=>r.length===7 && /^(P\d|OPT-)/.test(r[0])).map(r=>r.map(s=>s.replaceAll('`',''))),
      rows.filter(r=>/^OPT-\d\d /.test(r[0])).map(r=>[r[0].split(' ')[0],r[3].replace(/h$/,'')]),
      rows.filter(r=>r.length===4 && /^[A-Z]{2}$/.test(r[1])).map(r=>r.slice(0,3)),
      rows.filter(r=>r.length===3 && /^[A-Z]{2}-\d\d$/.test(r[0])),
      rows.filter(r=>/^CP\d\d$/.test(r[0])),
      rows.filter(r=>/^CE-\d\d /.test(r[0])).map(r=>[r[0].split(' ')[0],r[2]]),
    ];
    tables.forEach((t,i)=>claim(t,expected[i],'Master mismatch in table '+(i+1)));
    console.log('Master tables reconciled',expected.map(rows=>rows.length));
  }
  const fingerprint = digest(JSON.stringify(tables));
  console.log('Master fields SHA-256',fingerprint);
  assert.equal(fingerprint,'6e23652e94a6cc8e62a90f7ee84344df48891288574023159f9f4121fb2cf1c0','Reconcile the revised fields against the approved Master');

  for(const [id,scope] of Object.entries(groups)) assert.equal(byGroup[id].original,scope,id);
  const common = ['P01','P02','P03','P04','P05','P06'];
  claim(paths.A,[...common,'P07A','P09','P10'],'Route A');
  claim(paths.B,[...common,'P07B','P08B','P09','P10'],'Route B');
  claim(bridge.map(x=>x[0]),['collections','stack','queue','recursion','complexity','model','tests'],'Lem-in bridge');
  assert.equal(forumCheck[0],'shared-state');
  assert.equal(guideLinks.length,11);
  assert.equal(guideLinks.flatMap(p=>p.guide.topics).length,76);
  assert.ok(catalog.every(p=>p.status==='Draft guide'));
  const branchOnly = {A:['AL-12','NW-06'],B:['AL-10','AL-11','DS-07','OS-09','OS-10']};
  const mixed = {A:['NW-07','NW-08','NW-10','OS-07','OS-08'],B:['AL-03','AL-04','DS-06','OS-11','PG-04']};
  for (const route of ['A','B']) {
    claim(sorted(knowledge.filter(g=>g.branch===route).map(g=>g.id)),branchOnly[route],'Exclusive '+route);
    claim(sorted(knowledge.filter(g=>g.extra?.path===route).map(g=>g.id)),mixed[route],'Mixed '+route);
  }
  const extensionsExpected = ['PG-07','DS-02','DS-06','DS-08','AL-03','AL-09','DM-05','NW-01','NW-04','NW-05','FE-03','FE-07','SD-02','BE-08','DB-09'];
  claim(sorted(knowledge.filter(g=>g.extension).map(g=>g.id)),sorted(extensionsExpected),'Recommended and conditional material');
  const tasks = checkpoints.flatMap(c=>c.topics.map(t=>({...t,cp:c.id,month:c.month,week:c.week})));
  const projectPairs = guideLinks.flatMap(p=>p.guide.topics.map(t=>({project:p.id,...t})));
  for (const t of projectPairs) {
    assert.ok(t.evidence && t.depth && t.practice && t.question,t.id);
    const p = guideLinks.find(p=>p.id===t.project);
    assert.equal(p.guide.resources.find(r=>r.id===t.resources[0])?.priority,'Essential',t.project+' '+t.id);
    for (const k of [t.id,...t.related]) {
      const g=byGroup[k];
      assert.ok(g && (!g.branch || p.role==='Path '+g.branch),'Project branch scope '+k);
    }
  }
  const edgeLabels = [];
  const rows = knowledge.map(g=>{
    // Examine all prior links, including indirect ones. Related links can cross paths.
    function visit(k,chain=[]) {
      assert.ok(byGroup[k] && !chain.includes(k),'Missing or cyclic prerequisite '+k);
      assert.ok(!byGroup[k].branch || byGroup[k].branch===g.branch,'Wrong path in '+g.id+' prerequisites');
      for (const prior of byGroup[k].prior) visit(prior,[...chain,k]);
    }
    visit(g.id);
    assert.ok(g.practice && g.evidence && g.readings.length,g.id);
    const links = g.opportunities;
    const direct = links.filter(p=>p.depth).map(p=>p.id+' '+p.depth);
    const related = links.filter(p=>!p.depth && p.topic).map(p=>p.id);
    const context = links.filter(p=>!p.topic).map(p=>p.id);
    const settings = [...g.owner.matchAll(/CP([\d/–]+)/g)].flatMap(m=>m[1].split('/').flatMap(r=>{
      const [lo,hi=lo]=r.split('–').map(Number);
      return Array.from({length:hi-lo+1},(_,i)=>numbered('CP',lo+i));
    }));
    const refs=g.checkpoints.map(c=>c.id);
    const delta=settings.filter(s=>!refs.includes(s)).map(s=>'§6.2 only '+s)
      .concat(refs.filter(s=>!settings.includes(s)).map(s=>'§7 only '+s));
    edgeLabels.push(...delta.map(label=>g.id+' '+label));
    return {
      Group:g.id, Domain:g.domain.name, Scope:g.scope, 'Minimum in preview':g.minimum,
      'Branch addition':g.extra?.target??'—','Recommended or conditional':g.extension??'—',
      'Review first':list(g.prior), 'Related across branches':list(g.related.filter(k=>byGroup[k].branch && byGroup[k].branch!==g.branch)),
      'Direct cards and project depth':list(direct), 'Related card only':list(related),
      'General section only':list(context), 'Main settings §6.2':g.owner, 'Exam reference differences':list(delta),
      'Common topic anchors':list(tasks.filter(t=>t.groups.includes(g.id)).map(t=>t.cp+'#'+t.anchor)),
      'Elective context':list(electives.filter(e=>e.groups.includes(g.id)).map(e=>e.id)),
      'Extension context':list(extensions.filter(e=>e.groups.includes(g.id)).map(e=>e.id)),
      'Independent evidence prompt':g.evidence,
      'Review limit':'Draft group only. Rubric and individual outcomes unavailable.'
    };
  });
  claim(edgeLabels.filter(l=>l.includes('§6.2 only')),['DM-06 §6.2 only CP02'],'Settings missing from §7');
  assert.equal(months.length,6);
  for (const [i,m] of months.entries()) {
    claim(m.pair.map(c=>c.id),[numbered('CP',2*i+1),numbered('CP',2*i+2)],'Monthly pair');
    for (const c of m.pair) assert.ok(c.individual && !c.ai && c.hours===3 && c.week===2*Number(c.id.slice(2)),c.id);
  }
  for (const t of tasks) {
    assert.ok(t.introduce && t.practice && t.depth && t.evidence,t.title);
    assert.ok([...t.groups,...t.dependencies].every(id=>byGroup[id] && !byGroup[id].branch),t.title);
  }
  claim(electives.filter(e=>e.compatibility!=='Compatible').map(e=>e.id),['OPT-11','OPT-13','OPT-16'],'Holds');
  claim(electives.map(e=>e.requires),['P01',null,null,...Array(5).fill('P02'),'P03',...Array(4).fill('P06'),...Array(5).fill('P10')],'Elective prerequisites');
  assert.ok(roles.length===8 && upgrades.length===11 && extensions.length===6);
  claim(total,[46,66],'Backend selection excluding CE-05');
  csv('groups',rows);
  csv('checkpoints',tasks.map(t=>({
    Month:t.month,Week:t.week,Checkpoint:t.cp,Anchor:t.anchor,Topic:t.title,
    'Common groups':list(t.groups), 'Mixed groups at common depth':list(t.groups.filter(k=>byGroup[k].extra)),
    'Earlier skills':list(t.dependencies),'Draft target':t.depth,'Rehearsal evidence':t.evidence,
    'Project examples only':list(t.projects),'Readings':list(t.books.map(b=>b.publisher+' · '+b.section)),
    'Limit':'Individual · 3 hours · No AI · Rehearsal only · Timing pending'
  })));
  const links=knowledge.flatMap(g=>g.opportunities);
  console.log('Group-to-project links, direct, related, context', links.length,links.filter(l=>l.depth).length,
    links.filter(l=>l.topic && !l.depth).length,links.filter(l=>!l.topic).length);
  console.log('Prior links, related links',knowledge.flatMap(g=>g.prior).length,knowledge.flatMap(g=>g.related).length);
  console.log('Groups in §7, checkpoint/group pairs, topic links, §7-only pairs',unique(tasks.flatMap(t=>t.groups)).length,
    checkpoints.flatMap(c=>c.groups).length,tasks.flatMap(t=>t.groups).length,edgeLabels.filter(l=>l.includes('§7 only')).length);
  console.log('Structural consistency only. Educational approval outstanding.');
} finally {
  await server.close();
}
