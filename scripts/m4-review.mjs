// Run from the repository root. Use the same validated static model as Astro.
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const preview='http://127.0.0.1:4321';
const out='digital-product/frontend/M4-';
const join=items=>items.join(' | ') || 'None listed';
function csv(name,rows){
  function cell(value){
    const raw=String(value??'Pending review');
    // Write literal values when opening in spreadsheet software.
    return '"'+(/^[=+@-]/.test(raw)?"'":'')+raw.replaceAll('"','""')+'"';
  }
  const cols=Object.keys(rows[0]);
  const lines=[cols,...rows.map(row=>cols.map(k=>row[k]))].map(row=>row.map(cell).join(','));
  writeFileSync(out+name+'.csv','\uFEFF'+lines.join('\r\n')+'\r\n');
  console.log(name,rows.length);
}
const server=await createServer({configFile:false,logLevel:'error',
  server:{middlewareMode:true,watch:null,hmr:false},appType:'custom'});
try{
  const { knowledge,assignments,groupURL,cpURL }=await server.ssrLoadModule('/src/lib/knowledge.ts');
  const { checkpoints }=await server.ssrLoadModule('/src/lib/checkpoints.ts');
  const { projectDays }=await server.ssrLoadModule('/src/lib/teaching.ts');
  const labels=new Map([...assignments].map(([key,item])=>[item,key]));
  const supplemental=knowledge.flatMap(g=>g.readings.filter(r=>!r.assignment));
  for(const r of supplemental)labels.set(r,r.group+' · '+r.section);
  const tasks=checkpoints.flatMap(cp=>cp.topics.map((t,i)=>({
    cp,t,key:cp.id+' · topic '+(i+1),url:preview+cpURL(cp.id)+'#'+t.anchor
  })));

  csv('crosswalk',knowledge.map(g=>({
    'Group ID':g.id,Domain:g.domain.name,Concept:g.title,Scope:g.scope,
    'Master §6.2 verbatim':g.original,'Minimum by activity':g.minimum,
    'Additional branch work':g.extra?'Path '+g.extra.path+' · '+g.extra.target:'None listed',
    'Recommended or conditional':g.extension??'None listed',
    'Planned settings §6.2':g.owner,
    'Primary project settings':join(g.owners.map(p=>p.id)),
    'Guide connections and local depth':join(g.opportunities.map(p=>p.id+' · '+p.role+' · '+(p.depth?'Draft project topic '+p.depth:p.topic?'Related topic '+p.topic:'Context only'))),
    'Guide links':join(g.opportunities.map(p=>preview+p.href)),
    '§7 checkpoint references':join(g.checkpoints.map(cp=>cp.id)),
    'Common topics':join(tasks.filter(({t})=>t.groups.includes(g.id)).map(({key})=>key)),
    'Suggested prior groups':join(g.prior),'Related groups':join(g.related),
    'Purpose':g.purpose,'Independent practice':g.practice,'Evidence prompt':g.evidence,
    'Project evidence prompts':join(g.opportunities.filter(p=>p.evidence).map(p=>p.id+' · '+p.evidence)),
    'Resources in register':join(g.readings.map(r=>labels.get(r))),
    'Aliases':join(g.aliases),'Local page':preview+groupURL(g.id),
    'Status':'Draft · group only · individual IDs, rubrics and verification unavailable'
  })));

  csv('teaching',tasks.flatMap(({cp,t,key,url})=>['A','B'].map(path=>{
    const timing=t[path];
    return {
      Checkpoint:cp.id,Path:path,Month:cp.month,'Target week':cp.week,Topic:key,Concept:t.title,
      'Common groups':join(t.groups),'Expected activity at checkpoint':t.depth,
      'Suggested prior groups':join(t.dependencies),'Prior knowledge':cp.prior,
      'Project support':timing.basis,
      'Draft project introduction opportunities':join(timing.windows.map(w=>w.label+(w.day?' · week '+Math.ceil(w.day/5):''))),
      'Teaching gap or caution':timing.note,
      'Proposed introduction or review':timing.timing,'Independent learning':t.introduce,
      'Proposed practice window':timing.practice,'Independent exercise':t.practice,
      'Evidence for rehearsal':t.evidence,'Resources in register':join(t.books.map(r=>labels.get(r))),
      'Gross project days in study week':projectDays(path,timing.studyWeek),
      'Gross project days in target week':cp.days[path],
      'Calendar risk':cp.days[path]===0?'Owner decision required · full audit week':
        cp.days[path]===1?'Only one gross project day · protect assessment and feedback':
        timing.conflict?'Previous week entirely audit · earlier window overlaps CP06':'Exact slot and net workload unconfirmed',
      'Remediation':cp.remediation,Activity:url,
      Status:'Draft proposal · no extra hours or mandatory projects · dates unconfirmed'
    };
  })));

  csv('resources',[...labels].map(([r,key])=>({
    Assignment:key,'Priority in context':r.kind,'Source context':r.project??r.group,
    'Branch of project':r.project?.endsWith('A')?'A':r.project?.endsWith('B')?'B':r.project?'Both':'See group scope',
    Publisher:r.publisher,Title:r.title,Section:r.section,URL:r.url,
    'Reading focus':r.level,'Why this section':r.why,
    'Knowledge links':join(knowledge.filter(g=>g.readings.includes(r)).map(g=>g.id)),
    'Checkpoint links':join(tasks.filter(({t})=>t.books.includes(r)).map(({key})=>key)),
    'Project reading':r.assignment?preview+r.assignment:'Supplement',
    'Access checked':r.checked,'Editorial status':'Draft · fit pending','Study time':'Unvalidated'
  })));
  const sources=supplemental.map(r=>'- **'+r.group+'** · '+r.kind+' · ['+r.publisher+' · '+r.section.replaceAll('[','(').replaceAll(']',')')+']('+r.url+')').join('\n');
  writeFileSync(out+'readings.md','# Supplemental reading sections\n\nDraft · 23 December 2026. Link checks confirm access only. Use the specified section for the matching gap. Editorial suitability and study times remain open. See the [resource register](M4-resources.csv) for the associated groups, topics, purpose and reading focus.\n\n'+sources+'\n');
} finally {
  await server.close();
}
