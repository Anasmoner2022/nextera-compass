import { byId, all, link } from './dom';
import { bridge, forumCheck, offRoute, priority, type GuideAnswers, type Phase } from '../lib/advice';
import { summarize, type Progress } from '../lib/progress';
import type { HistoryData } from '../lib/history';

export function showHome(phase:Phase, path:Progress["path"], history:HistoryData, answers:GuideAnswers) {
  const {current, week, checks, reports} = history;
  const project = phase.projects.find(p=>p.id === current);
  const inactive = !!current && offRoute(current,phase,path);
  const resume = project && !inactive ? project : null;
  byId('home-title').textContent = resume?.title ?? 'Plan your next step';
  byId('home-copy').textContent = resume
    ? resume.id + ' · Current project · ' + (phase.guidePrompts[resume.id] ? 'Draft guide' : 'Inventory only') + '. Review your requirements and record your work.'
    : 'Follow a learning path from Go fundamentals to your first full web forum.';
  byId('resume').setAttribute('href',resume?.url ?? '/journey/');
  byId('resume').querySelector('span')!.textContent = resume ? 'Open project' : 'Explore journey';
  (byId('current') as HTMLSelectElement).value = current ?? '';
  byId('unpin').hidden = !current;
  byId('current-note').textContent = inactive ? 'This project belongs to the other path. Choose a new project or switch back. Your history is preserved.'
    : project ? 'Current · ' + project.title : 'Optional. Pick up where you left off.';
  const action = priority(phase,path,history,answers);
  function task(id:string,title:string,body:string,href:string) {
    const el=byId(id);
    el.querySelector('b')!.textContent=title;
    el.querySelector('small')!.textContent=body;
    el.setAttribute('href',href);
  }
  task('priority',action.title,action.body,action.href);
  if (path) task('route-task','Review your Path '+path+' roadmap',
    (path === 'A' ? 'Net-cat · 9 projects · 26 weeks' : 'Tetris Optimizer and My LS 1 · 10 projects · 28 weeks') + '. Check gross windows and net study time.', '/journey/#roadmap');
  else task('route-task','Compare Path A and Path B','The first six projects are shared. Explore where the paths split and meet again.', '/journey/#compare');
  const subject = resume && phase.guidePrompts[resume.id] ? resume : phase.projects.find(p=>p.id==='P01')!;
  const prompts = phase.guidePrompts[subject.id]!;
  const study = summarize(Object.keys(prompts),answers[subject.id]!);
  if (resume === subject || Object.keys(answers[subject.id]!).length) {
    task('study-task','Review the '+subject.id+' self-check',study.complete
      ? 'All prompts answered · Self-report only. '+(study.gaps.length ? study.gaps.length+' to practice.' : 'Review your evidence with a peer.')
      : 'Review your evidence in the draft guide.',subject.url+'#self-check');
  } else task('study-task','Browse the core guides','Explore both pathways and find a project to practice. All guides are drafts.','/projects/?status=Draft+guide&role=Core');
  const gaps = byId('gaps').querySelector('.gap-list')!;
  gaps.replaceChildren();
  for(const item of phase.projects) {
    const labels = phase.guidePrompts[item.id];
    if (!labels || item.id.startsWith('OPT-') || offRoute(item.id,phase,path)) continue;
    for (const id of summarize(Object.keys(labels),answers[item.id]!).gaps) {
      gaps.append(link(item.url+'#ask-'+id,item.id+' · '+labels[id]));
    }
  }
  for (const [id,label] of [...bridge,forumCheck]) {
    if(checks[id] === 'practice') gaps.append(link('/journey/#check-'+id,(id==='shared-state'?'Forum':'Common gate')+' · '+label));
  }
  byId('gaps').hidden = !gaps.childElementCount;

  const rows = byId('reports');
  rows.replaceChildren();
  function row(url:string, title:string, details:string) {
    const a=link(url,title);
    const desc = document.createElement('small');
    desc.textContent=details;
    a.append(desc);
    rows.append(a);
  }
  for (const item of phase.projects) {
    const report = reports[item.id];
    const count = Object.keys(answers[item.id] ?? {}).length;
    if (!report && !count) continue;
    const work = report?.work === 'working' ? 'In progress' : report?.work === 'done' ? 'Work finished' : 'Work unreported';
    const audit = report?.audit === 'pending' ? 'Follow-up needed' : report?.audit === 'done' ? 'Audit finished' : 'Audit unreported';
    const extra = count ? ' · '+count+' self-check responses' : '';
    row(item.url+'#report',item.id+' · '+item.title,(offRoute(item.id,phase,path) ? 'Other path · ' : '') + work+' · '+audit+extra);
  }
  if (bridge.some(([key])=>checks[key])) row('/journey/#gate','Common readiness gate','Review your private responses');
  if (checks['shared-state']) row('/journey/#forum','Forum · Shared state',checks['shared-state']==='practice'?'Need practice':'Can demonstrate · Self-report');
  if (!rows.childElementCount) rows.textContent='Your project reports and self-checks will appear here.';
  (byId('week') as HTMLSelectElement).value=week ? String(week) : '';
  const previews = all('[data-week]');
  const next = week && previews.find(cp=>Number(cp.dataset.week)>=week);
  const syllabus=byId('open-syllabus');
  const code=next?'CP'+String(Number(next.dataset.week)/2).padStart(2,'0'):'';
  syllabus.setAttribute('href',next?'/checkpoints/'+code+'/':'/checkpoints/');
  syllabus.textContent=next?'Prepare for '+code+' →':'Browse all checkpoints →';
  for(const el of previews) el.hidden = next !== el;
  byId('late-week').hidden = !week || !!next;
  byId('late-week').textContent = path==='A' && week && week>26 ? 'Beyond the Path A planning target. Review any outstanding gaps.' : 'All 12 target weeks have elapsed. Revisit outstanding gaps and feedback.';
}
