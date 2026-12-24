import { roadmap } from './roadmap';

export const branches=['A','B'] as const;
export type Branch=typeof branches[number];
export type Opportunity={
  id:string;start:number;end:number;label:string;day:number|null;
};

// Count only gross project days. Never borrow an audit, bridge or buffer day.
export function projectDays(path:Branch,week:number){
  return roadmap[path].steps.filter(s=>s.id.startsWith('P')).reduce((days,s)=>{
    const first=Math.max((week-1)*5+1,s.start);
    const last=Math.min(week*5,s.start+s.learningDays-1);
    return days+Math.max(0,last-first+1);
  },0);
}

// Compare with the start of the relative target week. A cohort date is unknown.
// Gross windows give opportunities. Nothing here books hours or moves an audit.
export function teachingWindow(path:Branch,week:number,row:{days:Record<string,number|null|undefined>;caution:string|null}) {
  const first=(week-1)*5+1;
  const last=week*5;
  const sequence=roadmap[path].steps.filter(s=>s.id.startsWith('P'));
  const windows:Opportunity[]=sequence.filter(s=>Object.hasOwn(row.days,s.id)).map(s=>{
    const end=s.start+s.learningDays-1;
    const offset=row.days[s.id];
    if(offset!==null && (!offset || offset>s.learningDays))throw new Error('Invalid draft day '+s.id);
    const day=offset===null ? null : s.start+offset-1;
    return {id:s.id,start:s.start,end,day,label:s.id+' · '+(day?'day '+day:'days '+s.start+'–'+end+' · day unknown')};
  });
  const candidateDay=windows.find(w=>w.day!==null)?.day;
  const narrow=candidateDay===first-1;
  const basis=!windows.length ? 'Independent study' : !candidateDay ? 'Day unknown' : candidateDay>last ? 'Later project topic'
    : candidateDay>=first ? 'Same target week' : narrow ? 'Minimal lead time' : row.caution ? 'Partial support' : 'Earlier opportunity';
  const risk=basis!=='Earlier opportunity';
  const priorWeek=week-1;
  const available=sequence.filter(s=>s.start<first);
  const candidate=available.at(-1)!;
  const lastDay=Math.min(first-1,candidate.start+candidate.learningDays-1);
  const studyWeek=Math.ceil(lastDay/5);
  const conflict=studyWeek<priorWeek;
  const timing='Week '+studyWeek+' · '+candidate.id+' study window';
  const practice='Week '+studyWeek+' · targeted preparation after study';
  const reason = ({
    'Independent study':'No matching project on this path. Start with the independent activity.',
    'Day unknown':'The project does not specify a teaching day. Arrange an independent introduction.',
    'Earlier opportunity':'Check prior evidence and revisit only gaps.',
    'Minimal lead time':'The draft introduction falls on the last day before the target week. Begin earlier unless rehearsal time is confirmed.',
    'Partial support':'Use earlier work as context and cover the missing part independently.',
    'Same target week':'Do not rely on teaching in the target week. Practise earlier.',
    'Later project topic':'The project topic comes later. Introduce it independently beforehand.',
  })[basis];
  return {path,week,windows,basis,risk,studyWeek,priorWeek,timing,practice,conflict,
    note:[reason,row.caution,conflict?'Week '+priorWeek+' has no gross project study. The earlier option overlaps a checkpoint week and needs review. Protect audit time.':null].filter(Boolean).join(' ')};
}
