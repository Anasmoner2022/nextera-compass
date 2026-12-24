import { z } from 'zod';
import data from '../content/inventory.json';

// Master §§2–3. The overview's duration and the gross NextEra windows have different units.
const localRequired = 'Progression-required (official optional)';
const days = z.number().int().positive();
const projectSchema = z.strictObject({
  id: z.string().regex(/^(?:P0[1-6]|P07[AB]|P08B|P09|P10|OPT-(?:0[1-9]|1[0-8]))$/),
  slug: z.string().regex(/^(?:Git|[a-z0-9]+(?:-[a-z0-9]+)*)$/),
  title: z.string().trim().min(1),
  official: z.enum(['Mandatory', 'Optional', 'Open']),
  role: z.enum(['Common core', localRequired, 'Path A', 'Path B', 'Elective']),
  language: z.enum(['Go', 'Shell', 'C']),
  team: z.enum(['1', '2–3', '3–4', '4–5']),
  weeks: z.union([z.literal(1), z.literal(2), z.literal(4)]),
  learningDays: days.optional(),
  auditDays: days.optional(),
}).superRefine((project, ctx) => {
  const elective = project.id.startsWith('OPT-');
  if (elective !== (project.role === 'Elective')) {
    ctx.addIssue({ code: 'custom', path: ['role'], message: 'Project ID and NextEra role conflict' });
  }
  for (const key of ['learningDays', 'auditDays'] as const) {
    if (elective ? project[key] !== undefined : project[key] === undefined) {
      ctx.addIssue({ code: 'custom', path: [key], message: 'Gross windows apply to core projects only' });
    }
  }
});

export type Project = z.infer<typeof projectSchema>;

export const inventorySchema = z.strictObject({
  projects: z.array(projectSchema).length(29),
  // Only project identities appear here. The bridge and evidence review are separate milestones.
  paths: z.strictObject({ A: z.array(z.string()).length(9), B: z.array(z.string()).length(10) }),
  // Master §6.2 scope text for P03 and its two checkpoint references. No individual outcomes.
  groups: z.record(z.string().regex(/^[A-Z]{2}-\d{2}$/), z.string().trim().min(1)),
}).superRefine(({ projects, paths }, ctx) => {
  for (const key of ['id', 'slug'] as const) {
    if (new Set(projects.map(project => project[key].toLowerCase())).size !== projects.length) {
      ctx.addIssue({ code: 'custom', path: ['projects'], message: 'Duplicate project ' + key });
    }
  }

  for (const branch of ['A', 'B'] as const) {
    // The approved Pxx IDs encode sequence within each path, independent of file order.
    const expected = projects
      .filter(({ role }) => role === 'Common core' || role === localRequired || role === 'Path ' + branch)
      .map(({ id }) => id)
      .sort();
    if (expected.length !== paths[branch].length || expected.some((id, index) => paths[branch][index] !== id)) {
      ctx.addIssue({ code: 'custom', path: ['paths', branch], message: 'Incorrect project reference or order' });
    }
  }
});

export const { projects, paths, groups } = inventorySchema.parse(data);
