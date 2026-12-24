import { z } from 'zod';
import metadata from '../content/catalog.json';
import { projects, type Project } from './inventory';
import { electiveById } from './electives';
import { guides } from './guide';

// Families and §6.1 domain names help with discovery. They do not assert competency coverage.
const text = z.string().trim().min(1);
const domain = z.enum([
  'Programming & Go', 'Problem Solving', 'Data Structures',
  'Algorithms', 'Discrete Mathematics', 'Operating Systems & Unix',
  'Computer Networking', 'Backend Engineering', 'Databases',
  'Frontend Engineering', 'Web Security', 'Software Architecture',
  'Software Delivery', 'Testing & Debugging', 'Professional Engineering',
  'AI Engineering',
]);
const hours = z.number().int().positive();
const detail = z.strictObject({
  id: text,
  summary: text,
  prerequisite: text,
  family: text,
  domains: z.array(domain).min(1),
  keywords: z.array(text).min(1),
  extraHours: z.tuple([hours, hours]).refine(([low, high]) => low <= high, 'Reversed study range').optional(),
});

// One row per validated §3 identity. Only electives have an additional §5 study estimate.
export const catalogSchema = z.array(detail).length(projects.length).superRefine((rows, ctx) => {
  const seen = new Set<string>();
  rows.forEach(({ id, extraHours }, index) => {
    const project = projects.find(p => p.id === id);
    if (!project || seen.has(id)) {
      ctx.addIssue({ code: 'custom', path: [index, 'id'], message: 'Unknown or duplicate project ID' });
    } else if ((project.role === 'Elective') !== (extraHours !== undefined)) {
      ctx.addIssue({ code: 'custom', path: [index, 'extraHours'], message: 'Only electives require a focused study range' });
    }
    seen.add(id);
  });
});

export type GuideStatus = 'Inventory only' | 'Draft guide' | 'Reviewed guide';
export type CatalogItem = Project & z.infer<typeof detail> & { status: GuideStatus };

const details = new Map(catalogSchema.parse(metadata).map(item => [item.id, item]));
export const catalog: CatalogItem[] = projects.map(project => ({
  ...project,
  ...details.get(project.id)!,
  status: guides[project.id] || electiveById[project.id] ? 'Draft guide' : 'Inventory only',
}));
