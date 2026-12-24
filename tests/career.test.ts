import {it,describe,expect} from 'vitest';
import {careerSchema,roles,extensions,upgrades,options,total,backend,projectById} from '../src/lib/career';
import {electives,electiveSchema,interests} from '../src/lib/electives';
import {byGroup} from '../src/lib/knowledge';
import content from '../src/content/m5/career.json';
import a from '../src/content/m5/foundations.json';
import b from '../src/content/m5/web.json';
import c from '../src/content/m5/forum.json';

describe('Master §§3, 5, 8 and 9',()=>{
  it('preserves the specific prerequisites and exceptions for the eighteen optional records',()=>{
    expect(electives.map(e=>e.id)).toEqual(Array.from({length:18},(_,i)=>'OPT-'+String(i+1).padStart(2,'0')));
    expect(electives.map(e=>e.requires)).toEqual(['P01',null,null,'P02','P02','P02','P02','P02','P03','P06','P06','P06','P06','P10','P10','P10','P10','P10']);
    expect(projectById['OPT-02']!.prerequisite).toContain('CP05');
    expect(projectById['OPT-03']!.language).toBe('C');
    expect(projectById['OPT-12']!.prerequisite).toContain('never a Forum prerequisite');
    expect(electives.filter(e=>e.compatibility!=='Compatible').map(e=>e.id)).toEqual(['OPT-11','OPT-13','OPT-16']);
    expect(electives[1]!.groups).toEqual(expect.arrayContaining(['DS-03','AL-01','AL-03','PS-04','PS-05','PS-06']));
    expect(Object.values(interests).flat().every(id=>projectById[id]?.role==='Elective')).toBe(true);
  });
  it('links each elective to independent public copies, real groups, practice and resources',()=>{
    const urls=new Set<string>();
    for(const e of electives){
      expect(projectById[e.id]).toMatchObject({status:'Draft guide',role:'Elective'});
      expect(e.subject.url).toMatch(/^https:.*\/README.md$/);
      expect(e.audit.url).toMatch(/\/audit\/README.md$/);
      urls.add(e.subject.url!);urls.add(e.audit.url!);
      expect(e.exercise&&e.evidence&&e.pitfall&&e.exclude&&e.defer&&e.question).toBeTruthy();
      expect(e.groups.every(id=>byGroup[id])).toBe(true);
      expect(e.resources.some(r=>r.kind==='Essential')).toBe(true);
    }
    expect(urls.size).toBe(36);
  });
  it('distinguishes primary, alternative, stretch and further study profiles and all eleven upgrade ideas',()=>{
    expect(roles.filter(r=>r.kind==='Primary').map(r=>r.slug)).toEqual(['backend-internship','software-internship']);
    expect(roles.filter(r=>r.kind==='Alternative').map(r=>r.slug)).toEqual(['integration','qa']);
    expect(roles.find(r=>r.kind==='Stretch')!.slug).toBe('junior-go');
    expect(roles.filter(r=>r.kind==='Further study').map(r=>r.slug)).toEqual(['full-stack','ai-integration','machine-learning']);
    expect(upgrades.map(u=>u.project).sort()).toEqual(Object.keys(projectById).filter(id=>id.startsWith('P')).sort());
    expect(extensions[4]!.groups).toContain('AI-08');
    expect(extensions[4]!.exercise).toMatch(/mock API/);
  });
  it('keeps backend time and applied AI separate and all optional',()=>{
    expect(options).toHaveLength(24);
    expect(backend.map(e=>e.id)).toEqual(['CE-01','CE-02','CE-03','CE-04','CE-06']);
    expect(total).toEqual([46,66]);
    expect(extensions.map(e=>e.hours)).toEqual([[6,8],[12,16],[10,14],[12,18],[12,18],[6,10]]);
    expect(options.slice(18).every(o=>o.requires==='P10')).toBe(true);
  });
  it('rejects malformed content, unknown IDs, unsupported advice, mismatched sources and review conflicts',()=>{
    const list=[...a,...b,...c];
    expect(electiveSchema.safeParse(list.slice(1)).success).toBe(false);
    for(const patch of [{id:'P01'},{groups:['NW-10.01']},{resources:[]},{prior:''},{subject:list[0]!.audit},{progress:1}]){
      expect(electiveSchema.safeParse([{...list[0],...patch},...list.slice(1)]).success).toBe(false);
    }
    expect(electiveSchema.safeParse(list.map(e=>({...e,compatibility:'Compatible'}))).success).toBe(false);
    for(const patch of [{hours:[6,9]},{id:'CE-07'},{groups:['AI-99']},{mandatory:true},{projects:['OPT-01']}]){
      expect(careerSchema.safeParse({...content,extensions:[{...extensions[0],...patch},...extensions.slice(1)]}).success).toBe(false);
    }
    expect(careerSchema.safeParse({...content,roles:roles.map(r=>({...r,slug:'duplicate'}))}).success).toBe(false);
  });
});
