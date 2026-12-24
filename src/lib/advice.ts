import { summarize, type Progress } from './progress';
import type { HistoryData } from './history';

// Local prompt keys identify self-reports only. These are not curriculum IDs.
export const bridge = [
  ['collections', 'Arrays, slices and maps', 'Can you choose among an array, slice and map and explain the trade-off?', 'Index repeated values by key, then explain what an ordered slice would preserve.'],
  ['stack', 'Stack · LIFO', 'Can you implement a simple stack and show the last item leaving first?', 'Push three distinct values, pop them and test the empty case.'],
  ['queue', 'Queue · FIFO', 'Can you implement a simple queue and show the first item leaving first?', 'Interleave adding and removing values. Trace the order by hand and test it.'],
  ['recursion', 'Recursion · L2', 'Can you explain a base case, the call stack and the order of returns?', 'Trace three nested calls. Label each frame and the point where the recursion stops.'],
  ['complexity', 'Basic complexity', 'Can you explain how time and space change as the input grows?', 'Compare a single scan with nested scans. Count comparisons for two input sizes.'],
  ['model', 'Models and constraints', 'Can you model the state of a problem and identify its constraints?', 'Model a queue with a size limit and describe an invalid transition.'],
  ['tests', 'Tests and failure analysis', 'Can you reproduce a failing case and test the change that fixes it?', 'Minimize a failing input and record the expected and observed result. Add a regression test.'],
] as const;
export const forumCheck = ['shared-state', 'Shared-state safety',
  'Can you show how you protected shared state and tested concurrent changes?',
  'Trace two overlapping updates to a shared counter. Protect the update in a small Go exercise and test it with the race detector. Explain why the solution works.'] as const;
export const checkIds = [...bridge.map(c => c[0]), forumCheck[0]];
export function readiness(key: 'gate'|'forum', checks: HistoryData['checks']) {
  const scope = key === 'gate' ? bridge : [forumCheck];
  const result = summarize(scope.map(c => c[0]), checks);
  const first = result.gaps[0] ?? result.unanswered[0];
  const topic = scope.find(c => c[0] === first)?.[1];
  const target = first ? 'check-' + first : key;
  const message = result.gaps.length ? 'Practice ' + topic + ' and revisit your report.'
    : first ? 'Still unreported · ' + topic + '. Review the evidence before moving on.'
    : 'All prompts answered · Self-report only. Review your evidence with a peer and confirm the prerequisites.';
  return { ...result, target, message };
}
export type Phase = {
  paths: Record<'A'|'B', string[]>;
  projects: {id:string, title:string, url:string}[];
  guidePrompts: Record<string,Record<string,string>>;
};
export function offRoute(id: string, {paths}: Phase, path: Progress['path']) {
  return !!path && !id.startsWith('OPT-') && !paths[path].includes(id);
}
export type Action = { title: string; body: string; href: string };
export type GuideAnswers = Record<string,Progress['answers']>;
export function priority(phase: Phase, path: Progress['path'], {current, reports, checks}: HistoryData, answers: GuideAnswers): Action {
  const find = (id:string) => phase.projects.find(p => p.id === id)!;
  const currentProject = current && find(current);
  if (!current || !currentProject) return {
    title: 'Find your starting point', body: 'Start with Go Reloaded or choose the project you’re already working on.', href: find('P01').url
  };
  if (offRoute(current, phase, path)) return {
    title: 'Choose a project on Path ' + path, body: currentProject.title + ' is on the other path. Its reports stay in My activity.', href: '/#current-project'
  };
  if(current.startsWith('OPT-'))return {
    title:'Return to your core route',body:'This is an optional project. Check your core priorities before planning extra work.',href:'/journey/'
  };
  const gate = readiness('gate',checks);
  const forum = readiness('forum',checks);
  const review = (kind:'gate'|'forum'):Action => {
    const check = kind === 'gate' ? gate : forum;
    return { title: kind === 'gate' ? 'Review the common gate before Lem-in' : 'Check shared state before Forum',
      body:check.message, href:'/journey/#'+check.target };
  };
  if (current === 'P09' && !gate.canSuggestNext) return review('gate');
  if (current === 'P10' && !forum.canSuggestNext) return review('forum');
  const prompts = phase.guidePrompts[current];
  if (prompts) {
    const result = summarize(Object.keys(prompts),answers[current] ?? {});
    const auditPending = reports[current]?.work === 'done' && reports[current]?.audit === 'pending';
    const prompt = result.gaps[0] ?? (auditPending ? undefined : result.unanswered[0]);
    if (prompt) return { title: (result.gaps.length ? 'Practice · ' : 'Check · ') + prompts[prompt],
      body: result.gaps.length ? 'Return to your suggested exercise and test the result.' : 'Review the evidence for this self-check.',
      href: currentProject.url + '#ask-' + prompt };
  }
  const report = reports[current];
  if (report?.work !== 'done') return {
    title: report?.work === 'working' ? 'Continue your project' : 'Check your starting point',
    body: 'Review prerequisites and confirm the subject with your campus before recording your work.',
    href: currentProject.url + (current === 'P03' ? '#before' : '#prerequisites')
  };
  if (report.audit !== 'done') return {title:'Review your peer audit', body:'Arrange peer feedback and address any gaps. Record your own audit update here.',href:currentProject.url+'#report'};
  if (current === 'P06' && !path) return {title:'Compare the two paths',body:'Explore the branch after Groupie Tracker. Choose when it suits you.',href:'/journey/#compare'};
  const route = phase.paths[path ?? (phase.paths.A.includes(current) ? 'A' : 'B')];
  const next = route[route.indexOf(current)+1];
  if (next === 'P09') return review('gate');
  if (next === 'P10') return review('forum');
  if (!next) return {title:'Review your foundation evidence',body:'Check your chosen route, audits, unresolved gaps and individual defense with a peer.',href:'/journey/#buffer'};
  return {title:'Review ' + find(next).title, body:'Next in the sequence. Check your prerequisites and actual audit status before starting.',href:find(next).url};
}
