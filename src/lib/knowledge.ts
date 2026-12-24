import { z } from 'zod';
import { guides } from './guide';
import { projects } from './inventory';
import { groupIds, requirement, syllabus } from './requirements';
import basics from '../content/m4/foundations.json';
import applied from '../content/m4/applied.json';
import problemReadings from '../content/m4/problem-readings.json';
import practiceReadings from '../content/m4/practice-readings.json';
import supplements from '../content/m4/readings.json';

const text = z.string().trim().min(1);
export const validGroup = text.refine(id=>groupIds.includes(id),'Unknown competency group');
const distinct = (ids:string[])=>new Set(ids).size===ids.length;
export const references = z.array(validGroup).refine(distinct,'Duplicate reference');
const kinds = z.enum(['Essential','Recommended','Alternative','Reference']);
export type Reading = {
  title:string; section:string; publisher:string; why:string; level:string; url:string;
  kind:z.infer<typeof kinds>; checked:string|null; assignment?:string; project?:string;
};
const extraReadings = z.array(z.strictObject({
  group:validGroup, title:text, publisher:text, section:text, why:text, level:text,
  url:z.url({protocol:/^https$/}), kind:kinds, checked:z.iso.date(),
})).parse([...supplements,...problemReadings,...practiceReadings]);

export const guideLinks = projects.flatMap(p=>{
  const guide=guides[p.id];
  if(!guide)return [];
  const url='/projects/'+p.slug+'/';
  return [{...p,guide,url}];
});
export const assignments=new Map<string,Reading>();
for(const p of guideLinks) {
  for (const r of p.guide.resources) assignments.set(p.id+':'+r.id,{
    title:r.title,section:r.section,publisher:r.publisher,why:r.why,level:r.level,url:r.url,
    kind:r.priority,checked:r.reviewed,assignment:p.url+'#'+r.id,project:p.id,
  });
}
export const validReading = text.refine(key=>assignments.has(key),'Unknown project reading');
export const notesSchema = z.record(validGroup,z.strictObject({
  title:text,aliases:z.array(text).min(1),purpose:text,prior:references,related:references,
  practice:text,evidence:text,readings:z.array(validReading).refine(distinct),
})).superRefine((notes,ctx)=>{
  const seen=new Set<string>();
  function visit(id:string,chain:string[]) {
    if (seen.has(id)) return;
    if (chain.includes(id)) {
      ctx.addIssue({code:'custom',path:[id,'prior'],message:'Circular prerequisite'});
      return;
    }
    const row=notes[id];
    if(!row || row.related.includes(id)) {
      ctx.addIssue({code:'custom',path:[id],message:'Missing note or self-reference'});
      return;
    }
    for (const key of row.prior) visit(key,[...chain,id]);
    seen.add(id);
  }
  groupIds.forEach(id=>visit(id,[]));
});
if (Object.keys(basics).some(id=>Object.hasOwn(applied,id))) throw new Error('Duplicate group note');
const notes=notesSchema.parse({...basics,...applied});

export const knowledge = groupIds.map(id=>{
  const req=requirement(id);
  const note=notes[id]!;
  const checkpoints=syllabus.filter(cp=>cp.groups.includes(id));
  const opportunities=guideLinks.flatMap(p=>{
    const direct=p.guide.topics.find(t=>t.id===id);
    const related=p.guide.topics.find(t=>t.related.includes(id));
    const owner=req.owners.some(item=>item.id===p.id);
    if(!owner && !direct && !related) return [];
    const target=direct?.id ?? related?.id ?? (id.startsWith('AI-')?'ai-guidance':id.startsWith('PE-')?'self-check':'knowledge');
    return [{id:p.id,title:p.title,owner,role:p.role,href:p.url+'#'+target,
      topic:direct?.title ?? related?.title, depth:direct?.depth, evidence:direct?.evidence}];
  });
  const readings:Reading[]=[];
  for(const key of note.readings){
    const r=assignments.get(key)!;
    if(!readings.some(item=>item.url===r.url)) readings.push(r);
  }
  readings.push(...extraReadings.filter(r=>r.group===id));
  const keywords=[id,id.replace('-',''),req.domain.name,note.title,...note.aliases,req.original,
    ...checkpoints.map(c=>c.id),...opportunities.map(p=>p.id+' '+p.title)].join(' ');
  return {...req,...note,checkpoints,opportunities,readings,keywords};
});
export type Group = typeof knowledge[number];
export const byGroup=Object.fromEntries(knowledge.map(g=>[g.id,g]));
export const groupURL=(id:string)=>'/knowledge/'+id+'/';
export const cpURL=(id:string)=>'/checkpoints/'+id+'/';
export const monthURL=(month:number)=>'/checkpoints/month/'+month+'/';
export function topicReadings(key:string|null,ids:string[]):Reading[] {
  if (key) return [assignments.get(key)!];
  // Lead with the focal concept. Pair both structures for the list/tree comparison.
  const focus=ids[0]==='DS-06' && ids.includes('DS-08') ? ids : ids.slice(0,1);
  return extraReadings.filter(r=>focus.includes(r.group) && (r.kind==='Essential'||r.kind==='Reference'));
}
