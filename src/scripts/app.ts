import { createProgressStore, type Answer, type Progress } from '../lib/progress';
import { createPreparationStore } from '../lib/preparation';
import { createHistoryStore } from '../lib/history';
import { checkIds, offRoute, readiness, type Phase } from '../lib/advice';
import { createOptionalStore } from '../lib/optional';
import { bindPlanner } from './planner';
import { showHome } from './home';
import { bindGuide } from './guide';
import { all, byId } from './dom';

const phase:Phase & {practiceCounts:number[]} = JSON.parse(byId('phase-data').textContent!);
const page = document.body.dataset.page;
const onGuide = page === 'guide';
const project = document.body.dataset.project;
// Keep the original M1 key as the sole path preference. Each guide owns its answers.
const stores = Object.fromEntries(Object.entries(phase.guidePrompts).map(([id,prompts]) =>
  [id,createProgressStore(Object.keys(prompts),undefined,id)]));
const progress = stores.P03!;
const preparation=createPreparationStore(phase.practiceCounts);
const activity = createHistoryStore(phase.projects.map(p => p.id), checkIds);
const preference=createOptionalStore();
const planner=byId('planning-form')?bindPlanner(preference,refresh):null;
const guide = onGuide||page==='record' ? bindGuide(stores[project!]!,refresh) : null;
const prior = new Map<string,Answer|null>();
const prompts = all<HTMLFieldSetElement>('[data-check]');
const modes = {
  saved: ['On this device','Choices are saved only in this browser on this device.'],
  memory: ['This tab only','Some changes cannot be saved. Keep this tab open and export before navigating away.'],
  incompatible: ['Earlier data kept','An earlier or unreadable save is preserved. Changes to that record are temporary. Export before leaving, or reset to save again.'],
} as const;

function refresh() {
  const { path } = progress.value;
  const answers = Object.fromEntries(Object.entries(stores).map(([id,store])=>[id,store.value.answers]));
  const count = Object.values(answers).reduce((sum,a)=>sum+Object.keys(a).length,0);
  const { current,reports,checks } = activity.value;
  const states = [...Object.values(stores).map(s=>s.mode),activity.mode,preparation.mode,preference.mode];
  const mode = states.includes('incompatible') ? 'incompatible' : states.includes('memory') ? 'memory' : 'saved';
  const [label,message] = modes[mode];
  const warning = byId('storage-warning');
  warning.textContent = message;
  warning.hidden = mode === 'saved';
  all('[data-storage-label]').forEach(el=>el.textContent=label);
  all('[data-storage-note]').forEach(el=>el.textContent=message);
  all('[data-path-label]').forEach(el=>el.textContent=path ? 'Path '+path : 'Choose a path');
  all<HTMLInputElement>('[data-route-choice],input[name=path]').forEach(el=>el.checked = el.value === (path ?? ''));
  const inactive = current && offRoute(current, phase, path);
  all('[data-path-note]').forEach(el=>{
    el.hidden = !inactive;
    el.textContent = inactive ? 'Your current project belongs to the other path. Pick a new one on Home or switch back. Your reports are preserved.' : '';
  });
  document.body.dataset.path = path ?? '';
  for(const el of all('[data-selected-branch]')) el.hidden=path!==el.dataset.selectedBranch;
  for(const el of all('[data-branch-note]')) {
    el.hidden=!path || path===el.dataset.branchNote;
    el.textContent='This guide belongs to the other path. Explore freely. Your selected path and saved evidence stay intact.';
  }
  byId('data-summary').textContent = Object.keys(reports).length+' project reports · '+count+' guide answers · '+Object.keys(checks).length+' readiness answers · '+preparation.size+' practice reminders';
  const list=byId('saved-practice');
  if(list) list.hidden=!preparation.size;
  for(const el of all('[data-review]')) el.hidden=!preparation.has(el.dataset.review!);
  for(const el of all('[data-save-practice]')){
    const saved=preparation.has(el.dataset.savePractice!);
    el.setAttribute('aria-pressed',String(saved));
    el.textContent=saved?'Saved for practice · Remove':'Save for practice';
  }
  const selected = !inactive && phase.projects.find(p=>p.id===current);
  for(const el of all<HTMLAnchorElement>('[data-current-link]')){
    el.href = selected ? selected.url : '/#current-project';
    el.querySelector('span')!.textContent = selected ? 'Current · '+selected.id : 'Choose project';
    el.title = selected ? selected.title : 'Choose your current project';
  }
  for (const button of all('[data-pin]')) {
    const pinned = button.dataset.pin === current;
    button.textContent = pinned ? 'Clear current project' : 'Set as current project';
  }
  if (project) {
    (byId('work') as HTMLSelectElement).value = reports[project]?.work ?? '';
    (byId('audit') as HTMLSelectElement).value = reports[project]?.audit ?? '';
    byId('report-note').textContent = project === current ? 'This is your current project.' : '';
  }
  if (page === 'home') showHome(phase,path,activity.value,answers);
  guide?.render(checks);
  planner?.render({phase,path,history:activity.value,answers,reliable:mode==='saved'});
  if (page === 'journey') {
    byId('route-state').textContent = path ? 'Path '+path+' selected. Both routes remain visible.' : 'Comparing both routes. No path selected.';
    for(const el of all('[data-step]')) {
      const id = el.dataset.step!;
      const r = reports[id];
      const status = [current === id && 'Current',r?.work === 'working' && 'In progress',r?.work === 'done' && 'Work finished',
        r?.audit === 'pending' && 'Follow-up needed',r?.audit === 'done' && 'Audit finished'].filter(Boolean);
      el.textContent = status.length ? status.join(' · ') + (offRoute(id,phase,path) ? ' · Other path' : '') : '';
      el.hidden = !el.textContent;
    }
    for(const key of ['gate','forum'] as const){
      const result = readiness(key,checks);
      const note=byId(key+'-advice');
      note.textContent=result.message;
      note.setAttribute('href','#'+result.target);
    }
    for(const field of prompts) {
      const id = field.dataset.check!;
      field.querySelectorAll('input').forEach(input=>input.checked=input.value===(checks[id]??''));
      field.querySelector<HTMLElement>('.undo')!.hidden = !prior.has(id);
      field.querySelector<HTMLElement>('.recommendation')!.hidden = checks[id] !== 'practice';
    }
  }
}

for(const el of all('[data-save-practice]')) el.addEventListener('click',()=>{
  preparation.toggle(el.dataset.savePractice!);
  refresh();
  byId('practice-status').textContent=preparation.has(el.dataset.savePractice!)?'Practice reminder added.':'Practice reminder removed.';
});
for(const field of prompts){
  const id=field.dataset.check!;
  field.addEventListener('change',event=>{
    prior.set(id,activity.value.checks[id]??null);
    activity.answer(id,((event.target as HTMLInputElement).value||null) as Answer|null);
    refresh();
  });
  field.querySelector('.undo')!.addEventListener('click',()=>{
    activity.answer(id,prior.get(id)??null);
    prior.delete(id);
    refresh();
    field.querySelector<HTMLInputElement>('input:checked')!.focus();
  });
}
for(const el of all<HTMLInputElement>('[data-route-choice],input[name=path]')){
  el.addEventListener('change',()=>{
    progress.setPath((el.value||null) as Progress['path']);
    refresh();
  });
}
for (const button of all('[data-pin]')) button.addEventListener('click',()=>{
  activity.setCurrent(activity.value.current === button.dataset.pin ? null : button.dataset.pin!);
  refresh();
});
for (const key of ['work','audit'] as const) {
  const select=byId(key) as HTMLSelectElement|null;
  if (project && select) select.addEventListener('change',()=>{
    activity.report(project,key,(select.value || null) as 'working'|'pending'|'done'|null);
    refresh();
  });
}
if (page==='home') {
  const current = byId('current') as HTMLSelectElement;
  current.addEventListener('change',()=>{ activity.setCurrent(current.value || null); refresh(); });
  byId('unpin').addEventListener('click',()=>{ activity.setCurrent(null); refresh(); current.focus(); });
  const week = byId('week') as HTMLSelectElement;
  week.addEventListener('change',()=>{ activity.setWeek(Number(week.value) || null); refresh(); });
}

const confirmation = byId('confirm-reset');
const result = byId('data-result');
byId('reset').addEventListener('click', () => {
  result.textContent = '';
  confirmation.hidden = false;
  byId('cancel-reset').focus();
});
byId('cancel-reset').addEventListener('click', () => {
  confirmation.hidden = true;
  byId('reset').focus();
});
byId('delete-data').addEventListener('click', () => {
  const guideRemoved = Object.values(stores).map(s=>s.reset()).every(Boolean);
  const historyRemoved = activity.reset();
  const practiceRemoved=preparation.reset();
  const preferenceRemoved=preference.reset();
  planner?.clear();
  const removed = guideRemoved && historyRemoved && practiceRemoved && preferenceRemoved;
  guide?.clear();
  prior.clear();
  refresh();
  confirmation.hidden = true;
  byId('reset').focus();
  result.textContent = removed ? 'Your local Compass data was cleared.'
    : 'Some stored data could not be removed. Reload and check browser permissions.';
});
byId('export').addEventListener('click', () => {
  const guides = Object.fromEntries(Object.entries(stores).filter(([id])=>id!=='P03'&&!id.startsWith('OPT-'))
    .map(([id,s])=>[id,JSON.parse(s.exportJSON())]));
  const electives=Object.fromEntries(Object.entries(stores).filter(([id])=>id.startsWith('OPT-')).map(([id,s])=>[id,JSON.parse(s.exportJSON())]));
  const data = { ...JSON.parse(progress.exportJSON()), guides, electives, optional:preference.exportData(), preparation:preparation.exportData(), history: JSON.parse(activity.exportJSON()) };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.download = 'compass-phase-1-self-report.json';
  link.href = url;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const search = byId('search');
const input = search.querySelector('input')!;
const entries = all<HTMLAnchorElement>('.results a');
const searchText = entries.map(entry => [entry.textContent, entry.dataset.keywords].join(' ').toLowerCase());
function filter() {
  const term = input.value.trim().toLowerCase();
  const words = term.split(/\s+/);
  let count = 0;
  for (const [index, entry] of entries.entries()) {
    entry.hidden = !words.every(word => searchText[index]!.includes(word));
    if (!entry.hidden) count++;
  }
  byId('search-count').textContent = !term ? (onGuide ? 'Search topics and resources in the '+project+' draft.' : page==='career'?'Find a role, portfolio checklist or extension.': (page==='knowledge'||page==='checkpoints') ? 'Search competency groups and checkpoint syllabi.' : 'Search the 29 project records by title or topic.')
    : count ? count + (count === 1 ? ' match' : ' matches')
    : 'No matches for “' + input.value.trim() + '”. Try a topic like HTTP.';
  byId('clear-search').hidden = count !== 0;
  search.querySelector('.results')!.scrollTop = 0;
}
input.addEventListener('input', filter);
input.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing) return;
  // Closing the dialog restores focus. Don't let Enter activate the opener again.
  event.preventDefault();
  entries.find(el => !el.hidden)?.click();
});
byId('clear-search').addEventListener('click', () => {
  input.value = '';
  filter();
  input.focus();
});

function show(id: string) {
  document.querySelector<HTMLDialogElement>('dialog[open]')?.close();
  const dialog = byId(id) as HTMLDialogElement;
  confirmation.hidden = true;
  result.textContent = '';
  dialog.showModal();
  if (id === 'search') {
    input.value = '';
    filter();
    input.focus();
  }
}
for (const button of all('button[data-open]')) {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    // WebKit can leave pointer-activated buttons unfocused.
    button.focus({ preventScroll: true });
    show(button.dataset.open!);
  });
}
for (const dialog of all<HTMLDialogElement>('dialog')) {
  dialog.addEventListener('click', event => {
    const target = event.target as Element;
    if (target.closest('[data-close],a')) dialog.close();
    if (target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
}
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    show('search');
  }
});
if (navigator.platform.startsWith('Mac')) document.querySelector('kbd')!.textContent = '⌘ K';

const sections = all('[data-section]');
const links = all<HTMLAnchorElement>('.guide-nav a');
let active = '';
function updateNav() {
  if (!sections.length) return;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const current = atEnd ? 'next-step' : sections.filter(s => s.getBoundingClientRect().top <= 128).at(-1)?.id ?? 'overview';
  if (current === active) return;
  active = current;
  links.forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function followAnchor() {
  if (!location.hash) return;
  const el = document.getElementById(location.hash.slice(1));
  if (!el) return;
  if (el instanceof HTMLDetailsElement) el.open = true;
  const focus = el instanceof HTMLDetailsElement ? el.querySelector('summary')! : el;
  if (focus.tabIndex < 0) focus.tabIndex = -1;
  focus.focus({ preventScroll: true });
  el.scrollIntoView();
}
document.addEventListener('click', event => {
  const a = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (a && a.hash === location.hash) followAnchor();
});
window.addEventListener('hashchange', followAnchor);
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
window.addEventListener("pageshow", event => { if (event.persisted && Object.values(stores).every(s=>s.mode==='saved') && activity.mode === "saved" && preparation.mode === 'saved') location.reload(); });
document.body.classList.add('enhanced');
refresh();
followAnchor();
updateNav();
