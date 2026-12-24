import { describe,it,expect } from 'vitest';
import { domains, expandRefs, groupIds, requirement, syllabus } from '../src/lib/requirements';
import { assignments, knowledge, byGroup, notesSchema, guideLinks } from '../src/lib/knowledge';
import { checkpoints, checkpointSchema, months } from '../src/lib/checkpoints';
import { branches } from '../src/lib/teaching';
import { roadmap } from '../src/lib/roadmap';
import { createPreparationStore, PREPARATION_KEY } from '../src/lib/preparation';
import raw from '../src/content/m4/checkpoints.json';
import foundations from '../src/content/m4/foundations.json';
import applied from '../src/content/m4/applied.json';
import scopes from '../src/content/guide-groups.json';

const expected=[
  'DM-04 PG-01 PG-02 PG-03 PS-01 PS-02 PS-03',
  'AL-01 DM-01 DS-01 PG-03 PG-04',
  'AL-01 DM-01 DM-02 DS-02 DS-09 NW-01',
  'AL-01 AL-02 AL-03 DM-06 NW-03 NW-04',
  'AL-04 DS-03 DS-04 OS-01 OS-02 OS-03 OS-06',
  'AL-01 DM-06 DM-07 NW-05 OS-07 OS-12 PG-08 SD-01',
  'DM-03 DS-05 DS-06 DS-08 DS-09 OS-06 OS-08',
  'AL-04 AL-05 AL-06 DM-03 DS-03 DS-04 DS-05',
  'AL-05 AL-06 AL-07 AL-09 DS-09 PS-02 PS-05',
  'AL-08 AL-09 DM-04 DM-05 PS-05 PS-06',
  'DB-01 DB-02 DB-03 DB-04 DB-05 DB-06 DB-07',
  'BE-01 BE-06 BE-07 BE-08 DB-06 DB-08 DB-09 TD-01 TD-05 WS-02 WS-03 WS-04 WS-05 WS-06 WS-07 WS-08'
];

describe('Master §§6 and 7',()=>{
  it('retains the exact domain counts, ordered groups and original varying depths',()=>{
    expect(domains.map(d=>d.id+d.count)).toEqual(['PG9','PS6','DS9','AL12','DM7','OS12','NW11','BE10','DB11','FE7','WS8','SA7','SD6','TD8','PE6','AI9']);
    expect(groupIds).toHaveLength(138);
    expect(knowledge.map(g=>g.id)).toEqual(Object.keys(scopes));
    expect(Object.fromEntries(knowledge.map(g=>[g.id,g.original]))).toEqual(scopes);
    expect(byGroup['DS-02']!.minimum).toContain('Explain hashing');
    expect(byGroup['DS-02']!.extension).toMatch(/hash table/);
    expect(byGroup['DB-07']!.minimum).toContain('1NF apply');
    expect(byGroup['DB-07']!.minimum).toContain('2NF/3NF understand');
    expect(byGroup['AL-04']!.minimum).toContain('L2 before Lem-in');
    expect(byGroup['AL-04']!.minimum).toContain('Apply recursion by graduation');
    expect(byGroup['PE-06']!.minimum).toContain('L5');
    expect(byGroup['NW-04']!.opportunities.find(p=>p.id==='P03')!.depth).toBe('L2');
    expect(requirement('PG-05').minimum).toContain('interfaces understand');
    expect(()=>requirement('DB-08.01')).toThrow();
  });
  it('keeps branch-only and mixed scopes separate from common checkpoint work',()=>{
    expect(knowledge.filter(g=>g.branch==='A').map(g=>g.id)).toEqual(['AL-12','NW-06']);
    expect(knowledge.filter(g=>g.branch==='B').map(g=>g.id)).toEqual(['DS-07','AL-10','AL-11','OS-09','OS-10']);
    expect(byGroup['OS-08']!.extra?.path).toBe('A');
    expect(byGroup['DS-06']!.extra?.path).toBe('B');
    expect(byGroup['DS-06']!.extension).toContain('heaps');
    expect(byGroup['OS-08']!.minimum).toMatch(/Understand/);
    expect(byGroup['OS-08']!.extra?.target).toMatch(/both/);
    expect(requirement('SA-01').owners.map(p=>p.id)).toEqual(['P01','P02']);
    expect(requirement('AI-08').owners).toHaveLength(11);
    expect(requirement('PE-02').owners.every(p=>p.team!=='1')).toBe(true);
    expect(byGroup['DM-06']!.checkpoints.map(c=>c.id)).toEqual(['CP04','CP06']);
  });
  it('resolves every suggested link, primary opportunity, assignment and evidence task',()=>{
    const used=new Set(knowledge.flatMap(g=>g.readings));
    expect([...assignments.values()].every(r=>used.has(r))).toBe(true);
    for(const g of knowledge){
      expect(g.readings.length).toBeGreaterThan(0);
      expect(g.title && g.purpose && g.evidence && g.practice && g.aliases.length).toBeTruthy();
      for(const id of [...g.prior,...g.related]) expect(byGroup[id]?.id).toBe(id);
      for(const p of g.opportunities) expect(guideLinks.some(item=>item.id===p.id)).toBe(true);
      for(const r of g.readings){
        expect(r.section&&r.why&&r.level&&r.checked).toBeTruthy();
        expect(r.url).toMatch(/^https:\/\//);
      }
    }
    expect([...new Set(knowledge.flatMap(g=>g.readings.map(r=>r.kind)))].sort()).toEqual(['Alternative','Essential','Recommended','Reference']);
  });
  it('rejects cycles, fabricated records, duplicate references and broken source keys',()=>{
    const notes={...foundations,...applied};
    for(const patch of [{prior:['PG-01']},{related:['XY-00']},{readings:['P10:no-such-reading']},{aliases:[]},{mastery:1}]){
      expect(notesSchema.safeParse({...notes,'PG-01':{...notes['PG-01'],...patch}}).success).toBe(false);
    }
    expect(notesSchema.safeParse({...notes,'PG-01.01':notes['PG-01']}).success).toBe(false);
    expect(notesSchema.safeParse(applied).success).toBe(false);
    for(const rule of ['BE-01/01','PG-00','DB-08–04','AI-00','AB-03','BE-01.01']) expect(()=>expandRefs(rule)).toThrow();
  });
  it('pairs two common syllabi in every month with the exact §7 range expansions',()=>{
    expect(months).toHaveLength(6);
    expect(months.map(m=>[m.start,m.end])).toEqual([[1,4],[5,8],[9,12],[13,16],[17,20],[21,24]]);
    expect(months.flatMap(m=>m.pair.map(c=>c.week))).toEqual([2,4,6,8,10,12,14,16,18,20,22,24]);
    expect(syllabus.map(cp=>[...cp.groups].sort().join(' '))).toEqual(expected);
    expect(checkpoints.flatMap(cp=>cp.groups)).toHaveLength(89);
    expect(months.every(m=>m.pair.length===2&&m.pair.every(cp=>cp.month===m.month))).toBe(true);
  });
  it.each(checkpoints)('$id has exact references, draft practice and a proposal before assessment on both paths',cp=>{
    expect(cp).toMatchObject({individual:true,ai:false,hours:3});
    expect([...new Set(cp.topics.flatMap(t=>t.groups))].sort()).toEqual([...cp.groups].sort());
    for(const t of cp.topics){
      expect(t.introduce&&t.depth&&t.practice&&t.evidence&&t.books[0]?.section).toBeTruthy();
      expect([...t.groups,...t.dependencies].every(id=>!byGroup[id]!.branch)).toBe(true);
      for(const path of branches){
        const proposal=t[path];
        expect(proposal.studyWeek).toBeGreaterThan(0);
        expect(proposal.studyWeek).toBeLessThan(cp.week);
        expect(proposal.note).toBeTruthy();
        const week=proposal.studyWeek;
        expect(roadmap[path].steps.some(s=>s.id.startsWith('P')&&s.start<=week*5&&s.start+s.learningDays-1>(week-1)*5)).toBe(true);
        for(const w of proposal.windows){
          expect(roadmap[path].steps.some(s=>s.id===w.id)).toBe(true);
          if(w.day!==null)expect(w.day>=w.start&&w.day<=w.end).toBe(true);
        }
      }
    }
  });
  it('flags audit-only target weeks and minimal lead time without changing a target',()=>{
    expect(checkpoints.filter(cp=>cp.days.A===0).map(cp=>cp.id)).toEqual(['CP08']);
    expect(checkpoints.filter(cp=>cp.days.B===0).map(cp=>cp.id)).toEqual(['CP09']);
    expect(checkpoints[7]?.warning).toContain('Path A');
    expect(checkpoints[8]?.warning).toContain('Path B');
    expect(checkpoints[11]!.topics[1]!.B.basis).toBe('Minimal lead time');
    expect(checkpoints[4]!.topics[1]!.A.basis).toBe('Day unknown');
    expect(checkpoints[8]!.topics[3]!.A.windows[0]?.day).toBe(87);
  });
  it('keeps the early graph and late Forum conflicts visible',()=>{
    const at=(cp:number,i:number)=>checkpoints[cp-1]!.topics[i-1]!;
    expect(at(7,1).A).toMatchObject({conflict:true,studyWeek:12,risk:true});
    expect(at(7,5).A.windows[0]?.day).toBe(71);
    expect(at(7,5).B.windows[0]?.id).toBe('P10');
    for(const p of branches)expect(at(8,2)[p].basis).toBe('Later project topic');
    expect(at(9,1).A.basis).toBe('Same target week');
    expect(at(9,1).B.basis).toBe('Later project topic');
    expect(at(11,1).B.windows[0]?.day).toBe(110);
    expect(at(11,3).B.basis).toBe('Later project topic');
    expect(at(12,4).B.risk).toBe(true);
    expect(at(12,4).B.windows.at(-1)?.day).toBe(124);
    expect(at(12,6).B.basis).toBe('Same target week');
  });
  it('fails closed on missing topics, bad or branch-only references and grading fields',()=>{
    const cp=raw[0]!;
    for(const patch of [{id:'CP13'},{topics:[]},{score:80},{topics:[{...cp.topics[0],dependencies:['AL-12']},...cp.topics.slice(1)]}]){
      expect(checkpointSchema.safeParse([{...cp,...patch},...raw.slice(1)]).success).toBe(false);
    }
  });
});

it('targets scheduling and invariants and pairs the two comparisons',()=>{
  expect(checkpoints[8]!.topics[2]!.books[0]?.title).toMatch(/Job Shop/);
  expect(checkpoints[9]!.topics[2]!.books[0]?.title).toMatch(/Loop invariants/);
  expect(checkpoints[3]!.topics[0]!.books).toHaveLength(2);
  expect(checkpoints[6]!.topics[3]!.books).toHaveLength(2);
});

describe('Separate local practice reminders',()=>{
  const sizes=checkpoints.map(c=>c.topics.length);
  function setup(initial:string|null=null){
    const data=new Map<string,string>([['unrelated','keep']]);
    if(initial!==null)data.set(PREPARATION_KEY,initial);
    const open=()=>createPreparationStore(sizes,()=>({getItem:k=>data.get(k)??null,setItem:(k,v)=>{data.set(k,v)},removeItem:k=>{data.delete(k)}}));
    return {open,data};
  }
  it('starts unknown, toggles valid tasks, exports no assessment and resets only its own data',()=>{
    const {open,data}=setup();
    const store=open();
    store.toggle('CP99#topic-1');
    expect(data.size).toBe(1);
    store.toggle('CP12#topic-2');
    expect(open().exportData()).toEqual({schemaVersion:1,contentRevision:1,source:'self-reported',practice:['CP12#topic-2']});
    store.toggle('CP12#topic-2');
    expect(open().size).toBe(0);
    expect(store.reset()).toBe(true);
    expect(data.get('unrelated')).toBe('keep');
  });
  it.each(['bad','null','{}','{"source":"self-reported","practice":["CP99#topic-1"],"schemaVersion":1,"contentRevision":1}',
    '{"source":"self-reported","practice":[],"schemaVersion":2,"contentRevision":1}'])('preserves rejected data %s',raw=>{
    const {open,data}=setup(raw);
    const store=open();
    expect(store.mode).toBe('incompatible');
    store.toggle('CP01#topic-1');
    expect(store.exportData()).toMatchObject({preservedData:raw});
    expect(data.get(PREPARATION_KEY)).toBe(raw);
  });
  it('handles blocked storage and refuses to replace newer work from another tab',()=>{
    const limited=createPreparationStore(sizes,()=>{throw Error('blocked')});
    limited.toggle('CP01#topic-1');
    expect(limited.mode).toBe('memory');
    expect(limited.size).toBe(1);
    const {open}=setup();
    const old=open();
    open().toggle('CP01#topic-1');
    old.toggle('CP01#topic-2');
    expect(old.mode).toBe('memory');
    expect(old.reset()).toBe(false);
    expect(open().has('CP01#topic-1')).toBe(true);
  });
});
