import { readiness, type Phase, type GuideAnswers } from './advice';
import { summarize, type Progress } from './progress';
import type { HistoryData } from './history';

export type Choice={
  id:string; title:string; href:string; hours:[number,number]; requires:string|null;
  compatibility:'Compatible'|'Check first'|'Defer'; prerequisite:string; reason:string;
};
export type Snapshot={
  phase:Phase; path:Progress['path']; history:HistoryData; answers:GuideAnswers; reliable:boolean;
};
export type Request={
  requested:boolean; declined:boolean; evidence:boolean; gaps:boolean; spare:number|null;
  protectedTime:boolean; review:boolean; campus:'unknown'|'confirmed'|'js'|'conflict';
};

// These checks apply only to the requested suggestion. Never gate a page or core progress.
export function assess(choice:Choice|undefined,state:Snapshot,request:Request) {
  const stop=(message:string,href?:string,label?:string)=>({suggest:false,message,href,label});
  if(request.declined) return stop('Optional suggestions are off. Your core path and evidence stay the same.');
  if(!choice||!request.requested) return stop('Browse freely or request a comparison for one option.');
  if(!state.reliable) return stop('Local reports are unavailable or out of date. Review your saved data before asking for a suggestion.');
  const {phase,path,history,answers}=state;
  const career=choice.id.startsWith('CE-');
  if(!career && request.campus==='js')return stop('Defer until after the JavaScript piscine. Keep the official subject intact.');
  if(choice.compatibility!=='Compatible')return stop(choice.reason,choice.href+'#official','Review the conflict');
  if(!career && request.campus!=='confirmed')return stop('Confirm the applicable subject, audit and Phase 1 compatibility before planning this elective.',choice.href+'#official','Check public sources');
  const current=history.current;
  if(career&&!path)return stop('Choose your path to review the required foundation evidence.','/journey/#compare','Compare paths');
  const route=path?phase.paths[path]:phase.paths.A.filter(id=>phase.paths.B.includes(id));
  if(!career&&(!current||!route.includes(current)))return stop('Select a current core project on your route. An elective cannot replace it.','/#current-project','Choose current project');
  const id=career?'P10':current!;
  if(!path&&['P09','P10'].includes(id))return stop('Select your route before reviewing branch evidence.','/journey/#compare','Compare paths');
  const url=(key:string)=>phase.projects.find(p=>p.id===key)!.url;
  const checks=history.checks;
  const unresolved=Object.keys(checks).find(k=>checks[k]==='practice');
  if(unresolved)return stop('Address the reported readiness gap first.','/journey/#check-'+unresolved,'Review this gap');
  for(const key of route){
    const gap=Object.entries(answers[key]??{}).find(([,v])=>v==='practice');
    if(gap)return stop('Revisit the reported gap in '+key+'.',url(key)+'#ask-'+gap[0],'Open practice');
    const report=history.reports[key];
    if(report?.work==='working'||report?.audit==='pending')return stop('Resolve the open work or audit in '+key+' first.',url(key)+'#report','Review '+key+' notes');
  }
  const ownGap=Object.entries(answers[choice.id]??{}).find(([,value])=>value==='practice');
  if(!career&&ownGap)return stop('Revisit this elective’s reported gap first.',choice.href+'#ask-'+ownGap[0],'Open practice');
  if(!career && history.reports[choice.id]?.work==='done')
    return stop('You already reported this elective’s work. Review your own notes if needed.',choice.href+'#report','View notes');
  if(!career && history.reports[choice.id]?.audit==='pending')
    return stop('This elective already has an audit follow-up. Address it before planning another attempt.',choice.href+'#report','View notes');
  if(choice.requires&&route.indexOf(choice.requires)>route.indexOf(id))
    return stop('This option builds on '+choice.requires+'. Revisit it after that work.',url(choice.requires),'View prerequisites');
  // Forum extensions need evidence across the chosen route. An elective uses the
  // current core project plus its named prerequisite, without counting other electives.
  const required=new Set([id,...(career?route:choice.requires?[choice.requires]:[])]);
  for(const key of required){
    const report=history.reports[key];
    if(report?.work!=='done'||report.audit!=='done')
      return stop('Report both project work and peer audit for '+key+' before considering this option.',url(key)+'#report','Review '+key+' notes');
    const result=summarize(Object.keys(phase.guidePrompts[key]??{}),answers[key]??{});
    if(!result.canSuggestNext)return stop('Required learning is still unreported in '+key+'.',url(key)+'#self-check','Review '+key+' evidence');
  }
  if(['P09','P10'].includes(id)){
    for(const kind of (id==='P10'?['gate','forum']:['gate']) as ('gate'|'forum')[]){
      const check=readiness(kind,checks);
      if(!check.canSuggestNext)return stop(check.message,'/journey/#'+check.target,'Review prerequisites');
    }
  }
  if(!request.evidence||!request.gaps)return stop('Confirm the prerequisite evidence and resolution of required learning and checkpoint gaps.');
  if(!request.protectedTime)return stop('Protect scheduled core work and the next phase before considering extra work.');
  if(!career&&!request.review)return stop('Reserve separate time for peer review before counting free study hours.');
  if(request.spare===null||!Number.isFinite(request.spare)||request.spare<choice.hours[1])
    return stop('Allow for the full '+choice.hours.join('–')+' focused hours. The available time is unknown or may fall short.');
  return {suggest:true,message:'Your reports support considering '+choice.title+' for this goal. It remains optional. Recheck your calendar before starting.',href:choice.href,label:'View this option'};
}

// Only a decline is remembered. Time, evidence confirmations and positive results expire on exit.
export const OPTIONAL_KEY='nextera-compass:optional:v1';
const declinedJSON=JSON.stringify({schemaVersion:1,declined:true});
type LocalData=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export function createOptionalStore(getStorage:()=>LocalData=()=>window.localStorage){
  let mode:'saved'|'incompatible'|'memory'='saved';
  let snapshot:string|null=null;
  try{
    snapshot=getStorage().getItem(OPTIONAL_KEY);
    if(snapshot!==null&&snapshot!==declinedJSON)mode='incompatible';
  }catch{mode='memory'}
  let declined=snapshot!==null;
  function write(value:boolean,reset=false){
    if(mode==='incompatible'&&!reset)return false;
    try{
      const storage=getStorage();
      const latest=storage.getItem(OPTIONAL_KEY);
      if(latest!==snapshot&&!(reset&&latest===null))throw new Error('Changed preference');
      if(value)storage.setItem(OPTIONAL_KEY,declinedJSON);
      else storage.removeItem(OPTIONAL_KEY);
      snapshot=value?declinedJSON:null;
      mode='saved';
      declined=value;
      return true;
    }catch{
      if(mode!=='incompatible')mode='memory';
      declined=value;
      return false;
    }
  }
  return {
    get mode(){return mode},get declined(){return declined},
    set:(value:boolean)=>write(value),reset:()=>write(false,true),
    exportData:()=>({schemaVersion:1,declined,...(mode==='incompatible'?{preservedData:snapshot}:{})}),
  };
}
