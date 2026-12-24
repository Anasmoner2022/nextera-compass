import { paths, projects } from './inventory';

// Master §§2.2, 7. These are relative active days and target weeks.
const daysPerWeek = 5;
const hoursPerDay = 4;
const bridgeDays = 2;
const bufferDays = 5;
export const checkpointWeeks = Array.from({ length: 12 }, (_, index) => (index + 1) * 2);

export type Step = {
  id: string;
  start: number;
  end: number;
  learningDays: number;
  auditDays: number;
};

function buildRoute(path: keyof typeof paths) {
  const steps: Step[] = [];
  let days = 0;
  let projectDays = 0;
  let auditDays = 0;

  function append(id: string, learningDays: number, auditDays: number) {
    const start = days + 1;
    days += learningDays + auditDays;
    steps.push({ id, start, end: days, learningDays, auditDays });
  }

  for (const id of paths[path]) {
    if (id === 'P09') append('gate', bridgeDays, 0);
    const project = projects.find(item => item.id === id);
    if (!project?.learningDays || !project.auditDays) throw new Error('Missing gross window for ' + id);
    append(id, project.learningDays, project.auditDays);
    projectDays += project.learningDays;
    auditDays += project.auditDays;
  }
  append('buffer', bufferDays, 0);

  // The checkpoint allowance comes out of project study once, at path level.
  const prep = 24;
  const exams = checkpointWeeks.length * 3;
  const feedback = 12;
  const budget = {
    learning: projectDays * hoursPerDay - prep - exams - feedback,
    audits: auditDays * hoursPerDay,
    prep, exams, feedback,
    bridge: bridgeDays * hoursPerDay,
    buffer: bufferDays * hoursPerDay,
  };
  const weeks = days / daysPerWeek;
  const totalHours = days * hoursPerDay;
  const allocated = Object.values(budget).reduce((sum, hours) => sum + hours, 0);
  if (weeks !== (path === 'A' ? 26 : 28) || allocated !== totalHours) {
    throw new Error('Inconsistent Phase 1 budget for Path ' + path);
  }
  return { steps, days, weeks, totalHours, budget };
}

export const roadmap = { A: buildRoute('A'), B: buildRoute('B') };
