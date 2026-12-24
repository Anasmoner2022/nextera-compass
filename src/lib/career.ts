import { z } from 'zod';
import content from '../content/m5/career.json';
import { groupIds } from './requirements';
import { catalog } from './catalog';
import { electives } from './electives';

const text=z.string().trim().min(1);
const core=catalog.filter(p=>p.role!=='Elective');
export const projectById=Object.fromEntries(catalog.map(p=>[p.id,p]));
export const projectURL=(id:string)=>'/projects/'+projectById[id]!.slug+'/';
export const careerURL=(key:string)=>'/career/'+key+'/';
export const optionURL=(key:string)=>'/career/options/?item='+key;
const project=text.refine(id=>core.some(p=>p.id===id),'Unknown core project');
const group=text.refine(id=>groupIds.includes(id),'Unknown group');
const extension=z.string().regex(/^CE-0[1-6]$/);
const refs=(item:z.ZodType<string>)=>z.array(item).min(1).refine(a=>new Set(a).size===a.length);
const hours=z.tuple([z.number().int().positive(),z.number().int().positive()]);
const windows=[[6,8],[12,16],[10,14],[12,18],[12,18],[6,10]];
export const careerSchema=z.strictObject({
  roles:z.array(z.strictObject({
    slug:z.string().regex(/^[a-z]+(-[a-z]+)*$/).refine(slug=>slug!=='options'),title:text,
    kind:z.enum(['Primary','Alternative','Stretch','Further study']),pitch:text,projects:refs(project),
    foundation:text,gap:text,evidence:text,portfolio:text,limit:text,extensions:refs(extension)
  })).length(8),
  extensions:z.array(z.strictObject({
    id:extension,title:text,hours,outcome:text,exercise:text,evidence:text,question:text,groups:refs(group),projects:refs(project),
    reading:z.strictObject({url:z.url({protocol:/^https$/}),publisher:text,title:text,section:text})
  })).length(6),
  upgrades:z.array(z.strictObject({project,title:text,idea:text,extension})).length(11)
}).superRefine((data,ctx)=>{
  if(new Set(data.roles.map(r=>r.slug)).size!==8 || new Set(data.upgrades.map(u=>u.project)).size!==11)
    ctx.addIssue({code:'custom',message:'Duplicate role or missing project upgrade'});
  data.extensions.forEach((ce,i)=>{
    if(ce.id!=='CE-0'+(i+1) || ce.hours.join()!==windows[i]?.join())
      ctx.addIssue({code:'custom',path:['extensions',i],message:'Mismatch with Master §8'});
  });
});
export const {roles,extensions,upgrades}=careerSchema.parse(content);
export type Role=typeof roles[number];
export type Extension=typeof extensions[number];
export const extensionById=Object.fromEntries(extensions.map(e=>[e.id,e]));
export const backend=extensions.filter(ce=>ce.id!=='CE-05');
export const total=[0,1].map(i=>backend.reduce((sum,e)=>sum+e.hours[i]!,0));
export const options=[
  ...electives.map(e=>{
    const p=projectById[e.id]!;
    return {id:p.id,title:p.title,href:projectURL(p.id),hours:p.extraHours!,requires:e.requires,
      compatibility:e.compatibility,prerequisite:p.prerequisite,reason:e.reason};
  }),
  ...extensions.map(e=>({id:e.id,title:e.title,href:careerURL(e.id),hours:e.hours,requires:'P10',
    compatibility:'Compatible' as const,prerequisite:'Forum and required foundation evidence on the selected path.',reason:''})),
];
