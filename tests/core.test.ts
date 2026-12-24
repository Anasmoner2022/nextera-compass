import { describe, it, expect } from 'vitest';
import { guideSchema, guidePrompts, guides } from '../src/lib/guide';
import { projects, paths, groups } from '../src/lib/inventory';
import { createProgressStore, summarize, PROGRESS_KEY } from '../src/lib/progress';
import approved from '../src/content/guide-groups.json';
import sources from '../src/content/sources.json';

const core = projects.filter(p=>p.role !== 'Elective');
const projectIds = core.map(p=>p.id).sort();
const areas:Record<string,string[]> = {
  P01:['PG-03','PG-08','OS-03','DM-06'], P02:['DS-02','SA-02'], P03:['NW-04','TD-03','WS-02'],
  P04:['FE-01','FE-03','FE-04','FE-07'], P05:['OS-12','SD-02','SD-05','NW-09'],
  P06:['NW-05','BE-04','PG-09','SA-05'], P07A:['NW-06','NW-07','OS-08','AL-12','TD-07'],
  P07B:['AL-04','PG-04','DS-07','AL-10','PS-05'], P08B:['OS-09','OS-10','OS-11','AL-03','AL-11'],
  P09:['AL-05','AL-06','AL-07','AL-09','DS-05'], P10:['BE-07','BE-08','TD-07','DB-08','DB-09','SD-05']
};

describe('Both draft pathways',()=>{
  it('resolves precisely the core inventory and approved group keys',()=>{
    expect(projectIds).toHaveLength(11);
    expect(Object.keys(guides).sort()).toEqual(projectIds);
    expect(Object.keys(sources).sort()).toEqual(projectIds);
    expect(Object.keys(approved)).toHaveLength(138);
    expect(approved).toMatchObject(groups);
    for (const path of Object.values(paths)) expect(path.filter(id=>!guides[id])).toEqual([]);
  });

  it.each(core)('$id has distinct public references, draft evidence and scoped resources',p=>{
    const g=guides[p.id]!;
    expect(g.status).toBe('Draft');
    expect(g.days).toHaveLength(p.learningDays!);
    expect(g.sources.campusRevision).toBeNull();
    const subject=p.slug.replace('web-stylize','web/stylize').replace('web-dockerize','web/dockerize');
    expect(g.sources.subject).toContain('/subjects/'+subject+'/README.md');
    expect(g.sources.audit).toContain('/subjects/'+subject+'/audit/README.md');
    expect(g.topics.map(t=>t.id)).toEqual(expect.arrayContaining(areas[p.id]!));
    expect(g.defense.question).toMatch(/\?$/);
    expect(Object.keys(guidePrompts[p.id]!)).toHaveLength(g.topics.length+2);
    const questions=Object.keys(guidePrompts[p.id]!);
    const answers=Object.fromEntries(questions.map(id=>[id,'demonstrate' as const]));
    expect(summarize(questions,{}).canSuggestNext).toBe(false);
    expect(summarize(questions,{...answers,defense:'practice'}).canSuggestNext).toBe(false);
    expect(summarize(questions,answers).canSuggestNext).toBe(true);
    for (const t of g.topics){
      expect(t.question).toMatch(/\?$/);
      expect(t.evidence.length).toBeGreaterThan(30);
      expect(t.practice.length).toBeGreaterThan(30);
      expect(g.resources.find(r=>r.id===t.resources[0])?.priority).toBe('Essential');
      for (const group of [t.id,...t.related]) expect(Object.hasOwn(approved,group)).toBe(true);
    }
    for(const r of g.resources){
      expect(r.minutes).toBeNull();
      expect(r.status).toBe('Editorial review pending');
      expect(r.section.length).toBeGreaterThan(2);
      expect(r.evidence.length).toBeGreaterThan(20);
      expect(r.url).toMatch(/^https:\/\//);
      expect(r.reviewed).toBeTruthy();
    }
    for (const c of g.checkpoints) {
      expect(c.week).toBe(2*Number(c.id.slice(-2)));
      expect(g.topics.map(t=>t.id)).toEqual(expect.arrayContaining(c.topics));
    }
  });
  it('rejects a missing lab, swapped source, extra day, invalid group, resource or checkpoint',()=>{
    const g=guides.P10!;
    for(const change of [
      {lab:undefined},{sources:guides.P01!.sources},{days:[...g.days,'Extra']},
      {topics:[{...g.topics[0],id:'DB-99'},...g.topics.slice(1)]},
      {resources:[...g.resources,{...g.resources[0],id:'unused'}]},
      {checkpoints:[{...g.checkpoints[0],week:99}]},{projectId:'OPT-01'},
    ]) expect(guideSchema.safeParse({...g,...change}).success).toBe(false);
  });
  it('separates branch-specific requirements and preserves common graduation evidence',()=>{
    const refs=(key:'A'|'B')=>paths[key].flatMap(id=>guides[id]!.topics.map(t=>t.id));
    expect(refs('A')).toContain('NW-06');
    expect(refs('A')).not.toContain('AL-10');
    expect(refs('A')).not.toContain('AL-11');
    expect(refs('B')).not.toContain('NW-06');
    expect(refs('B')).not.toContain('AL-12');
    expect(refs('B')).toEqual(expect.arrayContaining(['AL-10','AL-11']));
    for (const path of ['A','B'] as const) expect(refs(path)).toEqual(expect.arrayContaining(['AL-05','AL-06','DB-08','TD-07']));
    expect(guides.P07A!.sources.requirements).toMatch(/channels or mutexes/);
    expect(guides.P09!.sources.requirements).toMatch(/tunnel at most once/);
    expect(guides.P10!.sources.conflict).toContain('password hashing');
    expect(guides.P03!.topics.find(t=>t.id==='TD-03')!.evidence).toMatch(/DevTools.*HTTP client.*tests/);
  });
});

describe('Independent self-reports',()=>{
  function setup() {
    const data = new Map<string,string>();
    const storage = () => ({getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v),removeItem:(k:string)=>data.delete(k)});
    return { data, open:(id:string)=>createProgressStore(Object.keys(guidePrompts[id]!),storage,id) };
  }
  it('keeps overlapping question IDs distinct across paths and leaves the original key intact',()=>{
    const {data,open}=setup();
    const p03=open('P03');
    p03.setPath('A');
    p03.answer('renderer','practice');
    open('P07A').answer('defense','practice');
    open('P07B').answer('defense','demonstrate');
    p03.setPath('B');
    expect(JSON.parse(data.get(PROGRESS_KEY)!)).toMatchObject({path:'B',answers:{renderer:'practice'}});
    expect(open('P07A').value.answers.defense).toBe('practice');
    expect(open('P07B').value.answers.defense).toBe('demonstrate');
    expect(open('P02').value.answers).toEqual({});
    open('P07A').reset();
    expect(open('P07B').value.answers.defense).toBe('demonstrate');
  });
  it('isolates foreign, incompatible and corrupt records without overwriting them',()=>{
    const {data,open}=setup();
    for(const raw of ['invalid', JSON.stringify(open('P07A').value), JSON.stringify({...open('P10').value,promptRevision:88})]){
      data.set('nextera-compass:p10:v1',raw);
      const forum=open('P10');
      expect(forum.mode).toBe('incompatible');
      forum.answer('defense','practice');
      expect(data.get('nextera-compass:p10:v1')).toBe(raw);
      expect(JSON.parse(forum.exportJSON()).preservedData).toBe(raw);
      expect(open('P01').mode).toBe('saved');
    }
  });
});
