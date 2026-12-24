import { z } from 'zod';
import schedule from '../content/m4/opportunities.json';
import drafts from '../content/m4/checkpoints.json';
import { references, validReading, guideLinks, topicReadings, byGroup } from './knowledge';
import { syllabus } from './requirements';
import { projectDays, teachingWindow } from './teaching';
import { checkpointWeeks } from './roadmap';

const text=z.string().trim().min(1);
const topicSchema=z.strictObject({
  title:text,groups:references.refine(ids=>ids.length>0),depth:text,introduce:text,practice:text,evidence:text,
  dependencies:references,reading:validReading.nullable(),
  projects:z.array(text.refine(id=>guideLinks.some(p=>p.id===id))),
});
export const checkpointSchema=z.array(z.strictObject({
  id:text,title:text,prior:text,rehearsal:text,remediation:text,topics:z.array(topicSchema).min(1),
})).length(12).superRefine((drafts,ctx)=>{
  drafts.forEach((cp,i)=>{
    const base=syllabus[i];
    const assigned=new Set(cp.topics.flatMap(t=>t.groups));
    if(!base || base.id!==cp.id || base.week!==checkpointWeeks[i] ||
      base.groups.length!==assigned.size || !base.groups.every(id=>assigned.has(id))) {
      ctx.addIssue({code:'custom',path:[i],message:'Mismatched checkpoint, week or §7 coverage'});
    }
    const plan=schedule[i];
    if(plan?.rows.length!==cp.topics.length || schedule.length!==drafts.length ||
      new Set(cp.topics.map(t=>t.title)).size!==cp.topics.length) {
      ctx.addIssue({code:'custom',path:[i],message:'Duplicate or missing topic or schedule row'});
    }
    for(const [n,t] of cp.topics.entries()) {
      const row=plan?.rows[n];
      if(!row || plan?.id!==cp.id || row.topic!==t.title || Object.keys(row.days).join()!==t.projects.join()){
        ctx.addIssue({code:'custom',path:[i,n],message:'Review timing against the topic and its projects'});
      }
      if([...t.groups,...t.dependencies].some(id=>byGroup[id]?.branch)) {
        ctx.addIssue({code:'custom',path:[i,t.title],message:'Common checkpoints exclude branch-only requirements'});
      }
    }
  });
});
export const checkpoints=checkpointSchema.parse(drafts).map((cp,i)=>{
  const base=syllabus[i]!;
  const month=Math.floor(i/2)+1;
  const days={A:projectDays('A',base.week),B:projectDays('B',base.week)};
  const blocked=days.A===0?'A':days.B===0?'B':null;
  const warning=blocked ? 'On Path '+blocked+', week '+base.week+' is fully allocated to peer audit. A three-hour checkpoint slot needs owner review. Keep audit time protected.'
    : Math.min(days.A,days.B)===1 ? 'Only one gross project day falls in this target week on each path. Confirm the three-hour slot and allow for feedback before scheduling other study.' : null;
  return {...base,...cp,month,days,warning,hours:3,individual:true,ai:false,topics:cp.topics.map((topic,n)=>({
    ...topic,anchor:'topic-'+(n+1),books:topicReadings(topic.reading,topic.groups),
    A:teachingWindow('A',base.week,schedule[i]!.rows[n]!),B:teachingWindow('B',base.week,schedule[i]!.rows[n]!),
  }))};
});
export type Checkpoint=typeof checkpoints[number];
export const months=Array.from({length:6},(_,i)=>({
  month:i+1, start:i*4+1,end:i*4+4, pair:checkpoints.slice(i*2,i*2+2),
}));
