import { describe, expect, it } from 'vitest';
import { checkIds, type Phase } from '../src/lib/advice';
import { options, projectURL } from '../src/lib/career';
import { electives } from '../src/lib/electives';
import { guidePrompts } from '../src/lib/guide';
import { createHistoryStore, HISTORY_KEY } from '../src/lib/history';
import { projects, paths } from '../src/lib/inventory';
import { assess, createOptionalStore, OPTIONAL_KEY, type Request, type Snapshot } from '../src/lib/optional';
import { createProgressStore, PROGRESS_KEY } from '../src/lib/progress';

const phase:Phase={
  paths,
  projects:projects.map(({id,title})=>({id,title,url:projectURL(id)})),
  guidePrompts:{...guidePrompts,...Object.fromEntries(electives.map(e=>
    [e.id,{prior:'Elective prerequisites',review:'Optional evidence'}]))}
};
const choice=(id:string)=>options.find(item=>item.id===id)!;
const request:Request={
  requested:true,declined:false,evidence:true,gaps:true,spare:50,
  protectedTime:true,review:true,campus:'confirmed'
};
function memory(){
  const values=new Map<string,string>();
  return {
    getItem:(key:string)=>values.get(key)??null,
    setItem:(key:string,value:string)=>{values.set(key,value)},
    removeItem:(key:string)=>{values.delete(key)}
  };
}

// Build ordinary reports from the same core prompts and storage APIs as the app.
function reports(path:Snapshot['path'],current:string|null,completed:string[]=[]){
  const storage=memory();
  const journal=createHistoryStore(projects.map(p=>p.id),checkIds,()=>storage);
  journal.setCurrent(current);
  const answers:Snapshot['answers']={};
  for(const key of completed){
    journal.report(key,'work','done');
    journal.report(key,'audit','done');
    const prompts=Object.keys(phase.guidePrompts[key]!);
    const guide=createProgressStore(prompts,()=>storage,key);
    for(const prompt of prompts)guide.answer(prompt,'demonstrate');
    answers[key]=guide.value.answers;
  }
  if(completed.includes('P10'))for(const key of checkIds)journal.answer(key,'demonstrate');
  const state:Snapshot={phase,path,history:journal.value,answers,reliable:true};
  return state;
}
const afterForum=(path:'A'|'B')=>reports(path,'P10',paths[path]);
const compare=(id:string,state:Snapshot,patch:Partial<Request>={})=>
  assess(choice(id),state,{...request,...patch});

describe('Explicit elective suggestions',()=>{
  it('allows browsing without converting a page visit, an empty choice or a decline into a suggestion',()=>{
    const state=afterForum('A');
    const before=structuredClone(state);
    expect(assess(undefined,state,request).suggest).toBe(false);
    for(const item of options){
      expect(compare(item.id,state,{requested:false}).suggest).toBe(false);
      expect(compare(item.id,state,{declined:true})).toMatchObject({suggest:false,href:undefined});
      expect(compare(item.id,{...state,reliable:false}).suggest).toBe(false);
    }
    expect(state).toEqual(before);
  });

  it('requires a core project on the current route, respecting both branches and the common block',()=>{
    const state=reports(null,'P01',['P01']);
    expect(compare('OPT-01',state)).toMatchObject({suggest:true,href:projectURL('OPT-01')});
    for(const current of [null,'OPT-01','P07A','P07B','P08B','P09','P10']){
      expect(compare('OPT-01',{...state,history:{...state.history,current}}).suggest).toBe(false);
    }
    const selected=reports('B','P07A',['P01','P07A']);
    expect(compare('OPT-01',selected)).toMatchObject({suggest:false,href:'/#current-project'});
    expect(compare('OPT-01',{...selected,path:'A'}).suggest).toBe(true);
    expect(compare('OPT-01',{...selected,path:null}).suggest).toBe(false);
  });

  it('checks current work, audit and independent learning separately from the named prerequisite',()=>{
    for(const key of ['P02','P03']){
      const state=reports(null,'P03',['P02','P03']);
      expect(compare('OPT-04',state).suggest).toBe(true);
      for(const report of [{},{work:'done'},{audit:'done'},{work:'working',audit:'done'},{work:'done',audit:'pending'}] as const){
        state.history.reports[key]=report;
        expect(compare('OPT-04',state)).toMatchObject({suggest:false,href:projectURL(key)+'#report'});
      }
      state.history.reports[key]={work:'done',audit:'done'};
      delete state.answers[key]!.defense;
      expect(compare('OPT-04',state)).toMatchObject({suggest:false,href:projectURL(key)+'#self-check'});
      state.answers[key]!.defense='practice';
      expect(compare('OPT-04',state)).toMatchObject({suggest:false,href:projectURL(key)+'#ask-defense'});
      state.answers[key]!.defense='demonstrate';
      expect(compare('OPT-04',state).suggest).toBe(true);
    }
  });

  it('keeps prerequisite order even when a later report already exists',()=>{
    const state=afterForum('A');
    state.history.current='P02';
    for(const [id,prior] of [['OPT-09','P03'],['OPT-10','P06'],['OPT-14','P10']] as const){
      expect(compare(id,state)).toMatchObject({suggest:false,href:projectURL(prior)});
    }
    state.history.current='P06';
    expect(compare('OPT-12',state).suggest).toBe(true);
    expect(compare('OPT-14',state).suggest).toBe(false);
    state.history.current='P10';
    expect(compare('OPT-14',state).suggest).toBe(true);
  });

  it('checks skills for Push Swap and ATM without inventing an exam result or mandatory branch',()=>{
    const state=reports('A','P06',['P06']);
    expect(choice('OPT-02').prerequisite).toContain('CP05');
    for(const id of ['OPT-02','OPT-03']){
      expect(choice(id).requires).toBeNull();
      expect(compare(id,state,{evidence:false}).suggest).toBe(false);
      expect(compare(id,state).suggest).toBe(true);
    }
    state.history.checks.stack='practice';
    expect(compare('OPT-02',state)).toMatchObject({suggest:false,href:'/journey/#check-stack'});
  });

  it('respects a known gap on the requested elective without penalizing unrelated work',()=>{
    const state=afterForum('A');
    state.answers['OPT-02']={prior:'practice'};
    expect(compare('OPT-02',state)).toMatchObject({suggest:false,href:projectURL('OPT-02')+'#ask-prior'});
    expect(compare('OPT-03',state).suggest).toBe(true);
    expect(compare('CE-01',state).suggest).toBe(true);
  });

  it('returns to open core work, a pending audit or a known gap anywhere on the selected path',()=>{
    const state=reports('B','P08B',['P01','P08B']);
    expect(compare('OPT-01',state).suggest).toBe(true);
    state.history.reports.P06={work:'working'};
    expect(compare('OPT-01',state).href).toBe(projectURL('P06')+'#report');
    state.history.reports.P06={work:'done',audit:'pending'};
    expect(compare('OPT-01',state).suggest).toBe(false);
    state.history.reports.P06={work:'done',audit:'done'};
    state.answers.P06={prior:'practice'};
    expect(compare('OPT-01',state)).toMatchObject({suggest:false,href:projectURL('P06')+'#ask-prior'});
  });

  it('does not recommend repeating completed work or an elective awaiting review',()=>{
    const state=reports(null,'P01',['P01']);
    for(const entry of [{work:'done'},{audit:'pending'},{work:'done',audit:'done'}] as const){
      state.history.reports['OPT-01']=entry;
      expect(compare('OPT-01',state)).toMatchObject({suggest:false,href:projectURL('OPT-01')+'#report'});
    }
  });

  it('requires separate peer review time and campus confirmation, including for Open projects',()=>{
    const state=afterForum('B');
    for(const id of ['OPT-01','OPT-02','OPT-03']){
      expect(compare(id,state,{review:false}).suggest).toBe(false);
      for(const campus of ['unknown','conflict'] as const){
        expect(compare(id,state,{campus})).toMatchObject({suggest:false,href:projectURL(id)+'#official'});
      }
      const deferred=compare(id,state,{campus:'js'});
      expect(deferred.suggest).toBe(false);
      expect(deferred.message).toMatch(/after the JavaScript piscine/i);
    }
  });

  it('keeps unresolved public requirements deferred despite a local confirmation',()=>{
    const state=afterForum('A');
    for(const id of ['OPT-11','OPT-13','OPT-16']){
      const item=choice(id);
      expect(compare(id,state)).toMatchObject({suggest:false,message:item.reason,href:item.href+'#official'});
    }
    const item=choice('OPT-01');
    const deferred={...item,compatibility:'Defer' as const,reason:'Requires JavaScript'};
    expect(assess(deferred,state,request)).toMatchObject({suggest:false,message:deferred.reason});
  });
});

describe('Capacity and core evidence',()=>{
  it('requires an explicit report of resolved gaps and protected time for every option',()=>{
    const state=afterForum('B');
    for(const item of options){
      expect(compare(item.id,state).suggest).toBe(item.compatibility==='Compatible');
      for(const flag of ['gaps','evidence','protectedTime'] as const){
        expect(compare(item.id,state,{[flag]:false}).suggest).toBe(false);
      }
    }
  });

  it('uses the entire focused-hour range and rejects unknown or non-finite time',()=>{
    const state=afterForum('A');
    for(const item of options.filter(o=>o.compatibility==='Compatible')){
      const [low,high]=item.hours;
      for(const spare of [null,-1,0,low,high-1,NaN,Infinity]){
        expect(compare(item.id,state,{spare}).suggest).toBe(false);
      }
      const result=compare(item.id,state,{spare:high});
      expect(result).toMatchObject({suggest:true,href:item.href});
      expect(result.message).toContain('optional');
      expect(result.message).not.toMatch(/verified|passed|unlocked|\d+%|eligible/i);
    }
  });

  it('keeps every CE exploratory before Forum and supports each after a complete path',()=>{
    const extensions=options.filter(o=>o.id.startsWith('CE-'));
    expect(extensions).toHaveLength(6);
    for(const path of ['A','B'] as const){
      const before=reports(path,'P09',paths[path].slice(0,-1));
      const after=afterForum(path);
      const forumOnly=reports(path,'P10',['P10']);
      for(const ce of extensions){
        expect(compare(ce.id,before).suggest).toBe(false);
        expect(compare(ce.id,forumOnly).suggest).toBe(false);
        expect(compare(ce.id,{...after,path:null}).suggest).toBe(false);
        expect(compare(ce.id,after,{campus:'unknown',review:false})).toMatchObject({suggest:true,href:ce.href});
      }
    }
  });

  it('requires learning, work and peer-audit reports for every core project on the chosen path',()=>{
    for(const path of ['A','B'] as const){
      for(const key of paths[path]){
        const state=afterForum(path);
        delete state.history.reports[key]!.audit;
        expect(compare('CE-06',state)).toMatchObject({suggest:false,href:projectURL(key)+'#report'});
        state.history.reports[key]={audit:'done'};
        expect(compare('CE-06',state).suggest).toBe(false);
        state.history.reports[key]!.work='done';
        delete state.answers[key]!.defense;
        expect(compare('CE-06',state)).toMatchObject({suggest:false,href:projectURL(key)+'#self-check'});
      }
    }
  });

  it('keeps branch reports separate across path changes',()=>{
    const state=afterForum('A');
    state.history.reports.P07B={audit:'pending'};
    state.answers.P07B={prior:'practice'};
    expect(compare('CE-02',state).suggest).toBe(true);
    expect(compare('CE-02',{...state,path:'B'}).suggest).toBe(false);
    expect(state.history.reports.P07B.audit).toBe('pending');
    expect(state.answers.P07B.prior).toBe('practice');
  });

  it('does not override unknown or negative gate and Forum checks with a positive declaration',()=>{
    for(const key of checkIds){
      const state=afterForum('B');
      for(const status of [null,'practice'] as const){
        if(status)state.history.checks[key]=status;
        else delete state.history.checks[key];
        for(const id of ['CE-05','OPT-15']){
          expect(compare(id,state)).toMatchObject({suggest:false,href:'/journey/#check-'+key});
        }
      }
    }
  });
});

describe('Local opt-out preference',()=>{
  it('never writes on browse and persists only a decline without touching guide or history data',()=>{
    const storage=memory();
    const open=()=>createOptionalStore(()=>storage);
    const guide=createProgressStore(Object.keys(guidePrompts.P03!),()=>storage);
    guide.setPath('A');
    guide.answer('defense','demonstrate');
    const journal=createHistoryStore(projects.map(p=>p.id),checkIds,()=>storage);
    journal.setCurrent('P03');
    journal.report('P03','work','done');
    const original=[storage.getItem(PROGRESS_KEY),storage.getItem(HISTORY_KEY)];
    const preference=open();
    expect(preference.declined).toBe(false);
    expect(storage.getItem(OPTIONAL_KEY)).toBeNull();
    expect(preference.set(true)).toBe(true);
    expect(open().declined).toBe(true);
    expect(open().exportData()).toEqual({schemaVersion:1,declined:true});
    expect(JSON.parse(storage.getItem(OPTIONAL_KEY)!)).toEqual({schemaVersion:1,declined:true});
    expect(open().set(false)).toBe(true);
    expect(storage.getItem(OPTIONAL_KEY)).toBeNull();
    expect(open().declined).toBe(false);
    open().set(true);
    expect(open().reset()).toBe(true);
    expect(storage.getItem(OPTIONAL_KEY)).toBeNull();
    expect([storage.getItem(PROGRESS_KEY),storage.getItem(HISTORY_KEY)]).toEqual(original);
  });

  it.each(['broken','null','{}','{"schemaVersion":2,"declined":true}',
    '{"schemaVersion":1,"declined":false,"verified":true}'])('preserves unreadable or incompatible data until explicit reset · %s',raw=>{
    const storage=memory();
    storage.setItem(OPTIONAL_KEY,raw);
    const preference=createOptionalStore(()=>storage);
    expect(preference.mode).toBe('incompatible');
    expect(preference.declined).toBe(true);
    expect(preference.set(false)).toBe(false);
    expect(storage.getItem(OPTIONAL_KEY)).toBe(raw);
    expect(preference.exportData()).toEqual({schemaVersion:1,declined:true,preservedData:raw});
    expect(preference.reset()).toBe(true);
    expect(preference.mode).toBe('saved');
    expect(preference.declined).toBe(false);
    expect(storage.getItem(OPTIONAL_KEY)).toBeNull();
  });

  it('honors in-page opt-out while storage is unavailable',()=>{
    const preference=createOptionalStore(()=>{throw new Error('Unavailable')});
    expect(preference.mode).toBe('memory');
    expect(preference.set(true)).toBe(false);
    expect(preference.declined).toBe(true);
    expect(preference.exportData()).toEqual({schemaVersion:1,declined:true});
    expect(compare('CE-04',afterForum('A'),{declined:preference.declined}).suggest).toBe(false);
    expect(preference.reset()).toBe(false);
  });

  it('reports write failure without claiming persistence',()=>{
    const storage=memory();
    const preference=createOptionalStore(()=>({...storage,setItem(){throw new Error('Quota')}}));
    expect(preference.set(true)).toBe(false);
    expect(preference.mode).toBe('memory');
    expect(preference.declined).toBe(true);
    expect(storage.getItem(OPTIONAL_KEY)).toBeNull();
  });

  it('protects a decline saved by another tab against stale changes and resets',()=>{
    const storage=memory();
    const open=()=>createOptionalStore(()=>storage);
    const stale=open();
    expect(open().set(true)).toBe(true);
    expect(stale.set(false)).toBe(false);
    expect(stale.mode).toBe('memory');
    expect(stale.reset()).toBe(false);
    expect(open().declined).toBe(true);
  });
});
