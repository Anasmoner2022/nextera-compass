// Offline qualification only. Nothing here is imported into the application.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL('src/content/' + file + '.json', root), 'utf8'));
const { projects, paths } = read('inventory');
const { syllabus } = read('m4/baseline');
const checkpoints = read('m4/checkpoints');
const opportunities = read('m4/opportunities');
const folder = new URL('review/m6a/', root);
const check = process.argv.includes('--check');
const revision = 'M6A-RC1';
const days = [], teaching = [];
const week = d => Math.ceil(d / 5);
const range = (start, end) => Array.from({length: end - start + 1}, (_, i) => start + i);
const display = list => list.join(' | ') || 'None listed';
const count = (arr, label) => arr.filter(h => h === label).length;
const idAt = i => 'CP' + String(i + 1).padStart(2, '0');

// Independent anchors from Master §§2.1–2.2. Check both order and individual gross windows.
const windows = {
  P01:[6,4], P02:[6,4], P03:[7,5], P04:[5,3], P05:[5,4], P06:[11,6],
  P07A:[8,6], P07B:[7,6], P08B:[6,5], P09:[10,6], P10:[20,7]
};
const targets = {
  A: { study:240, audit:180, prep:24, exam:36, feedback:12, bridge:8, buffer:20 },
  B: { study:260, audit:200, prep:24, exam:36, feedback:12, bridge:8, buffer:20 }
};
const guides = {};
for (const [id, expected] of Object.entries(windows)) {
  const project = projects.find(p => p.id === id);
  assert.deepEqual([project.learningDays, project.auditDays], expected, id);
  const guide = read(id === 'P03' ? 'p03' : 'core/' + id);
  assert.equal(guide.projectId, id);
  assert.equal(guide.days.length, expected[0]);
  guides[id] = guide.days;
}
assert.equal(syllabus.length, 12);
assert.equal(checkpoints.length, 12);
assert.equal(opportunities.length, 12);

function baseline(path) {
  const branch = path === 'A' ? ['P07A'] : ['P07B','P08B'];
  assert.deepEqual(paths[path], ['P01','P02','P03','P04','P05','P06',...branch,'P09','P10']);
  const slots = new Map();
  function append(id, type, n) {
    for (let offset = 1; offset <= n; offset++) slots.set(slots.size + 1, {id,type,offset});
  }
  for (const id of paths[path]) {
    if (id === 'P09') append('Gate','bridge',2);
    append(id,'study',windows[id][0]);
    append(id,'audit',windows[id][1]);
  }
  append('Buffer','buffer',5);
  assert.equal(slots.size, path === 'A' ? 130 : 140);
  assert.equal([...slots.values()].filter(s => s.type === 'study').length, path === 'A' ? 78 : 83);
  return slots;
}

// Illustrative shared blocks. Each tuple gives first and last possible study day,
// rehearsal day and sitting day. Topic rows share the window, with no duration estimate.
function candidates(path, option) {
  const a = path === 'A', early = option === 'Earlier audit';
  return [
    [1,4,5,6], [11,14,15,16], [21,24,25,27], [33,34,35,37],
    [41,44,45,50], [51,54,55,56], early ? [57,59,60,67] : [57,59,69,70],
    [71,72,73,80], a ? [early ? 83 : 84,84,85,90] : [81,83,84,90],
    a ? [91,91,92,99] : [94,94,95,99],
    a ? [early ? 101 : 100,104,105,110] : [early ? 101 : 100,101,102,110],
    [111,114,115,116]
  ];
}

for (const option of ['Earlier audit','Later finish']) {
  const commonSittings = [];
  for (const path of ['A','B']) {
    const gross = baseline(path);
    const slots = new Map(gross);
    const blocked = path === 'A' ? 80 : 90;
    const auditStart = path === 'A' ? 75 : 86;
    const source = option === 'Earlier audit' ? auditStart - 1 : blocked + 3;
    // Rotate one whole study day into the blocked sitting. All audit and bridge
    // days retain their relative order. In the later option the last audit resumes.
    assert.equal(gross.get(source).type, 'study');
    const direction = Math.sign(blocked - source);
    for (let d = source; d !== blocked; d += direction) slots.set(d, gross.get(d + direction));
    slots.set(blocked, gross.get(source));
    assert.deepEqual([...slots.values()].filter(s => s.type !== 'study'),
      [...gross.values()].filter(s => s.type !== 'study'));
    const ledger = new Map([...slots].map(([d,s]) => [d, { hours:Array(4).fill(s.type) }]));
    const task = (d, cp, activity, hours) => {
      const entry = ledger.get(d);
      assert.deepEqual(entry.hours, Array(4).fill('study'));
      assert.equal(entry.activity, undefined, 'Double booking on day ' + d);
      Object.assign(entry, {cp,activity,hours});
    };
    const proposals = candidates(path,option);
    const grossCounts = [];
    for (const [i,[start,end,prep,exam]] of proposals.entries()) {
      const cp = checkpoints[i], id = idAt(i), target = (i + 1) * 2;
      assert.equal(syllabus[i].id, id);
      assert.equal(syllabus[i].week, target);
      assert.equal(cp.id, id);
      assert.equal(opportunities[i].id, id);
      assert.equal(cp.topics.length, opportunities[i].rows.length);
      assert.equal(week(exam), target);
      assert.ok((proposals[i-1]?.[3] ?? 0) < start && start <= end && end < prep && prep < exam);
      assert.ok(week(end) < target);
      if (path === 'A') commonSittings.push(exam);
      else assert.equal(exam, commonSittings[i]);
      grossCounts.push(range(target*5-4,target*5).filter(d => gross.get(d).type === 'study').length);
      const window = range(start,end);
      for (const d of window) task(d,id,'Shared study and possible lab',Array(4).fill('study'));
      task(prep,id,'Rehearsal after study',['study','study','prep','prep']);
      task(exam,id,'Individual sitting and response',['exam','exam','exam','feedback']);
      for (const [j,t] of cp.topics.entries()) {
        const draft = opportunities[i].rows[j];
        assert.equal(draft.topic,t.title);
        assert.deepEqual(Object.keys(draft.days),t.projects);
        const anchors = paths[path].filter(p => t.projects.includes(p)).map(p => {
          const offset = draft.days[p];
          if (offset === null) return p + ' unknown day';
          const [d] = [...gross].find(([,s]) => s.type === 'study' && s.id === p && s.offset === offset);
          return p + ' D' + d;
        });
        teaching.push({
          Revision:revision, Option:option, Path:path, Checkpoint:id, 'Target week':target,
          Topic:id + ' · topic ' + (j+1), Concept:t.title, Groups:display(t.groups),
          'Suggested prior groups':display(t.dependencies), 'Draft depth':t.depth,
          'Original gross anchors':anchors.join(' | ') || 'No matching project',
          'M4 caution':draft.caution ?? 'Check actual access',
          'Shared study days':display(window), 'Independent introduction':t.introduce,
          'Rehearsal day':prep, Rehearsal:t.practice, Evidence:t.evidence, 'Sitting day':exam,
          Status:'Draft · shared opportunity only · duration and feasibility unknown'
        });
      }
    }
    assert.deepEqual(grossCounts, path === 'A' ? [1,1,2,2,1,5,4,0,5,2,5,3] : [1,1,2,2,1,5,4,1,0,5,2,5]);
    const hours = [...ledger.values()].flatMap(e => e.hours);
    assert.equal(hours.length, path === 'A' ? 520 : 560);
    for (const [label,h] of Object.entries(targets[path])) assert.equal(count(hours,label),h,label);
    assert.equal([...gross].reduce((loss,[d,s]) => loss +
      (s.type === 'study' ? 4-count(ledger.get(d).hours,'study') : 0),0),72);
    for (const w of range(1,gross.size/5)) {
      assert.equal(range(w*5-4,w*5).flatMap(d => ledger.get(d).hours).length,20);
    }
    const dates = (id,type) => [...slots.keys()].filter(d => slots.get(d).id === id && ledger.get(d).hours.includes(type));
    const gate = dates('Gate','bridge');
    let previousEnd = 0;
    for (const id of paths[path]) {
      const study = dates(id,'study'), audit = dates(id,'audit');
      assert.equal(audit.length, windows[id][1]);
      if (id === 'P09') {
        // The earlier audit frees the final pre-bridge day for the sitting.
        if (option === 'Earlier audit') {
          assert.equal(previousEnd + 1, blocked);
          assert.equal(ledger.get(blocked).hours[0], 'exam');
          previousEnd = blocked;
        }
        assert.deepEqual(gate,[previousEnd+1,previousEnd+2]);
        previousEnd = gate.at(-1);
      }
      assert.ok(previousEnd < study[0] && study.at(-1) < audit[0], id + ' sequence');
      previousEnd = audit.at(-1);
    }
    assert.deepEqual(dates('Buffer','buffer'),range(previousEnd+1,gross.size));
    for (const [d,entry] of ledger) {
      const {id,type,offset} = gross.get(d);
      const planned = slots.get(d);
      const [h1,h2,h3,h4] = entry.hours;
      assert.equal(entry.hours.length,4);
      days.push({
        Revision:revision, Option:option, Path:path, Week:week(d), 'Active day':d,
        'Original block':id, 'Gross activity':type, 'Original offset':offset,
        'Original draft work to retain':type === 'study' ? guides[id][offset-1] : 'Reserved window',
        'Proposed block':h1 === 'exam' ? 'Checkpoint' : planned.id,
        Checkpoint:entry.cp ?? '', 'Illustrative use':entry.activity ?? planned.type,
        'Hour 1':h1, 'Hour 2':h2, 'Hour 3':h3, 'Hour 4':h4,
        'Study time displaced from original day':type === 'study' ? 4-count(entry.hours,'study') : 0,
        Status:'Provisional · owner and campus decision pending'
      });
    }
    console.log(option, path, hours.length + ' h', targets[path], 'Gate days', gate);
  }
}
assert.equal(days.length,540);
assert.equal(teaching.length,244);

function csv(name, rows) {
  const file = new URL(name,folder);
  const fields = Object.keys(rows[0]);
  function quote(value) {
    const text = String(value);
    return '"' + (/^[=+@-]/.test(text) ? "'" : '') + text.replaceAll('"','""') + '"';
  }
  const table = [fields, ...rows.map(row => fields.map(k => row[k]))];
  const data = '\uFEFF' + table.map(r => r.map(quote).join(',')).join('\r\n') + '\r\n';
  if (check) assert.ok(readFileSync(file,'utf8') === data, name + ' differs from inputs');
  else writeFileSync(file,data);
  console.log(check ? 'Checked' : 'Wrote',name,rows.length,'rows');
}
if (!check) mkdirSync(folder, {recursive:true});
csv('calendar-days.csv',days);
csv('calendar-teaching.csv',teaching);
