import { z } from 'zod';
import { projects } from './inventory';
import { groupIds } from './requirements';
import foundation from '../content/m5/foundations.json';
import web from '../content/m5/web.json';
import forum from '../content/m5/forum.json';

const text=z.string().trim().min(1);
const group=text.refine(id=>groupIds.includes(id),'Unknown group');
const external=z.url({protocol:/^https$/});
const reference=z.strictObject({url:external.nullable(),summary:text});
const source=z.strictObject({title:text,publisher:text,url:external,section:text,why:text,
  group,kind:z.enum(['Essential','Recommended','Reference']),type:text,focus:text});
export const checked='2026-12-23';
const ids=projects.filter(p=>p.role==='Elective').map(p=>p.id).sort();
const prerequisite:Record<string,string|null>={
  'OPT-01':'P01','OPT-02':null,'OPT-03':null,'OPT-04':'P02','OPT-05':'P02','OPT-06':'P02',
  'OPT-07':'P02','OPT-08':'P02','OPT-09':'P03','OPT-10':'P06','OPT-11':'P06','OPT-12':'P06',
  'OPT-13':'P06','OPT-14':'P10','OPT-15':'P10','OPT-16':'P10','OPT-17':'P10','OPT-18':'P10'
};
export const interests:Record<string,string[]>={
  Algorithms:['OPT-02','OPT-08'],Systems:['OPT-03','OPT-07'],Backend:['OPT-14','OPT-15','OPT-17','OPT-18'],
  Security:['OPT-16','OPT-14','OPT-17'],UX:['OPT-12','OPT-10','OPT-13'],Delivery:['OPT-01','OPT-05','OPT-09'],
  Integration:['OPT-11','OPT-14','OPT-13'],
};
export const electiveSchema=z.array(z.strictObject({
  id:text,prior:text,groups:z.array(group).min(1),minimum:z.array(text).min(2),recommended:text,
  exercise:text,evidence:text,pitfall:text,exclude:text,worth:text,defer:text,question:text,
  subject:reference,audit:reference,compatibility:z.enum(['Compatible','Check first','Defer']),
  reason:text,resources:z.array(source).min(1)
})).length(18).superRefine((list,ctx)=>{
  list.forEach((e,i)=>{
    const error=(message:string)=>ctx.addIssue({code:'custom',path:[i],message});
    if(e.id!==ids[i] || !Object.hasOwn(prerequisite,e.id))error('Expected elective '+ids[i]);
    const prior=prerequisite[e.id];
    if(prior&&!projects.some(p=>p.id===prior&&p.role!=='Elective'))error('Unknown prerequisite');
    if(new Set(e.groups).size!==e.groups.length || e.resources.some(r=>!e.groups.includes(r.group)))error('Check resource and group references');
    if(e.subject.url&&e.subject.url===e.audit.url)error('Subject and audit must be independent');
    if(e.compatibility==='Compatible'&&(!e.subject.url||!e.audit.url))error('Unresolved source review');
    if(['OPT-11','OPT-13','OPT-16'].includes(e.id)&&e.compatibility==='Compatible')error('Pending compatibility decision');
  });
});
export const electives=electiveSchema.parse([...foundation,...web,...forum]).map(e=>({
  ...e,requires:prerequisite[e.id]!,interests:Object.keys(interests).filter(key=>interests[key]!.includes(e.id)),
}));
export const electiveById=Object.fromEntries(electives.map(e=>[e.id,e]));
export type Elective=typeof electives[number];
