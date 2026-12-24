import { describe, expect, it } from 'vitest';
import { checkpointWeeks, roadmap } from '../src/lib/roadmap';

describe('Master §2.2 relative planning windows', () => {
  const common = [
    ['P01', 1, 10, 6, 4], ['P02', 11, 20, 6, 4], ['P03', 21, 32, 7, 5],
    ['P04', 33, 40, 5, 3], ['P05', 41, 49, 5, 4], ['P06', 50, 66, 11, 6],
  ];
  const windows = {
    A: [...common, ['P07A', 67, 80, 8, 6], ['gate', 81, 82, 2, 0],
      ['P09', 83, 98, 10, 6], ['P10', 99, 125, 20, 7], ['buffer', 126, 130, 5, 0]],
    B: [...common, ['P07B', 67, 79, 7, 6], ['P08B', 80, 90, 6, 5], ['gate', 91, 92, 2, 0],
      ['P09', 93, 108, 10, 6], ['P10', 109, 135, 20, 7], ['buffer', 136, 140, 5, 0]],
  };

  it.each(['A', 'B'] as const)('places each project, bridge and final buffer on Path %s', path => {
    const { steps } = roadmap[path];
    expect(steps.map(s => [s.id, s.start, s.end, s.learningDays, s.auditDays])).toEqual(windows[path]);
  });

  it('has exactly twelve alternate checkpoint weeks on either path', () => {
    expect(checkpointWeeks).toEqual([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]);
  });

  it.each([
    { path: 'A', days: 130, weeks: 26, totalHours: 520, learning: 240, audits: 180 },
    { path: 'B', days: 140, weeks: 28, totalHours: 560, learning: 260, audits: 200 },
  ] as const)('reserves 72 hours inside Path $path without reducing audit time', expected => {
    const { path, days, weeks, totalHours, learning, audits } = expected;
    const route = roadmap[path];
    expect(route).toMatchObject({ days, weeks, totalHours });
    expect(route.budget).toEqual({ learning, audits, prep: 24, exams: 36, feedback: 12, bridge: 8, buffer: 20 });
    expect(Object.values(route.budget).reduce((sum, value) => sum + value, 0)).toBe(totalHours);
    const projects = route.steps.filter(step => step.id.startsWith('P'));
    expect(projects.reduce((sum, step) => sum + step.learningDays * 4, 0)).toBe(learning + 72);
    expect(projects.reduce((sum, step) => sum + step.auditDays * 4, 0)).toBe(audits);
  });
});
