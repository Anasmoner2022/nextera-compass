import { z } from 'zod';
import data from '../content/p03.json';
import groups from '../content/guide-groups.json';
import sources from '../content/sources.json';
import { projects } from './inventory';

const core = projects.filter(p => p.role !== 'Elective');
const exercise = z.strictObject({ question: z.string().trim().endsWith('?'), practice: z.string().trim().min(1) });

const text = z.string().trim().min(1);
const list = z.array(text).min(1);
const publicLink = z.url({ protocol: /^https$/ });
// Mixed scopes can use approved verbs where the specification gives no single level.
const depth = text.refine(label => !/\bL(?![1-5]\b)\d+/.test(label), 'Invalid depth');
const groupId = text.refine(id => Object.hasOwn(groups, id), 'Unknown competency group');
const topic = z.strictObject({
  id: groupId,
  title: text,
  depth,
  summary: text,
  details: list,
  evidence: text,
  question: text.endsWith("?"),
  practice: text,
  resources: list,
  related: z.array(groupId),
});
const resource = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  publisher: text,
  section: text,
  url: publicLink,
  priority: z.enum(['Essential', 'Recommended']),
  why: text,
  level: depth,
  format: text,
  language: z.literal('English'),
  // A public link check does not approve the resource or establish a study duration.
  minutes: z.number().int().positive().nullable(),
  reviewed: z.iso.date().nullable(),
  evidence: text,
  status: z.literal('Editorial review pending'),
});
const checkpoint = z.strictObject({
  id: text.regex(/^CP(0[1-9]|1[0-2])$/),
  week: z.number().int(),
  title: text,
  topics: z.array(groupId).min(1),
  summary: text,
  practice: text,
}).refine(cp => cp.week === Number(cp.id.slice(2)) * 2, 'Unexpected relative week');

export type Topic = z.infer<typeof topic>;
export type Resource = z.infer<typeof resource>;
export type Checkpoint = z.infer<typeof checkpoint>;

export const guideSchema = z.strictObject({
  projectId: text.refine(id => core.some(p => p.id === id)),
  outcomes: list,
  prior: exercise,
  defense: exercise,
  days: list,
  lab: z.strictObject({ title: text, intro: text, steps: list, evidence: text }).optional(),
  revision: z.literal(1),
  status: z.literal('Draft'),
  sources: z.strictObject({
    subject: publicLink,
    audit: publicLink,
    checked: z.iso.date(),
    branch: text,
    access: z.literal('Public'),
    campusRevision: z.null(),
    requirements: text,
    review: text,
    conflict: text,
  }).refine(s => s.subject !== s.audit, 'Use separate subject and audit sources'),
  topics: z.array(topic).min(1),
  resources: z.array(resource).min(1),
  checkpoints: z.array(checkpoint).min(1),
  pitfalls: z.array(z.strictObject({ title: text, detail: text })).min(1),
  ai: list,
  recommended: list,
  exclusions: list,
}).superRefine((content, ctx) => {
  const project = core.find(p => p.id === content.projectId);
  const reference = sources[content.projectId as keyof typeof sources];
  if (content.sources.subject !== reference?.subject || content.sources.audit !== reference?.audit) {
    ctx.addIssue({code:'custom',path:['sources'],message:'Public references must match this project'});
  }
  if (content.days.length !== project?.learningDays) {
    ctx.addIssue({ code:'custom', path:['days'], message:'Use one proposal per gross learning day' });
  }
  if (content.projectId === 'P03' ? content.topics.length !== 6 || content.checkpoints.length !== 2 : !content.lab) {
    ctx.addIssue({ code:'custom', message:'Preserve the P03 Markdown lab and prompts, or provide a project lab' });
  }
  for (const key of ['topics', 'resources', 'checkpoints'] as const) {
    const ids = content[key].map(entry => entry.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: 'custom', path: [key], message: 'Duplicate ID' });
    }
  }
  const resources = new Map(content.resources.map(item => [item.id, item]));
  content.topics.forEach((item, index) => {
    const readings = item.resources.map(id => resources.get(id));
    // The first assignment is the direct study link on a reported gap.
    if (readings.some(link => !link) || readings[0]?.priority !== 'Essential' ||
      (content.projectId === 'P03' && readings[0].level !== item.depth)) {
      ctx.addIssue({ code: 'custom', path: ['topics', index, 'resources'],
        message: 'Use valid references and lead with an essential reading at the topic depth' });
    }
  });
  for (const id of resources.keys()) {
    if (!content.topics.some(t => t.resources.includes(id))) {
      ctx.addIssue({ code:'custom', path:['resources'], message:'Unassigned reading ' + id });
    }
  }
  const topicIds = new Set(content.topics.map(entry => entry.id));
  content.checkpoints.forEach((cp, index) => {
    if (cp.topics.some(id => !topicIds.has(id))) {
      ctx.addIssue({ code: 'custom', path: ['checkpoints', index, 'topics'],
        message: 'Checkpoint link must refer to a topic in this guide' });
    }
  });
});

// Validate once in Astro's build context. Do not ship the schema to the browser.
export type Guide = z.infer<typeof guideSchema>;
const drafts = import.meta.glob<Record<string,unknown>>('../content/core/*.json', { eager: true, import: 'default' });
export const guides: Record<string,Guide> = {};
for (const [file, draft] of Object.entries({ ...drafts, 'P03.json':data })) {
  const id = file.split('/').pop()!.replace('.json','');
  const source = sources[id as keyof typeof sources];
  if (draft.projectId !== id || guides[id]) throw new Error('Invalid guide identity ' + file);
  guides[id] = guideSchema.parse({ ...draft, sources:source });
}
for (const p of core) {
  if (!guides[p.id]) throw new Error('Missing core guide '+p.id);
}
export const guide = guides.P03!;
export const guidePrompts = Object.fromEntries(Object.values(guides).map(g => [g.projectId, {
  ...(g.projectId === 'P03' ? { renderer:'P02 renderer' } : { prior:'Prerequisites' }),
  ...Object.fromEntries(g.topics.map(t => [t.id, t.title])),
  defense:'Individual defense',
}]));

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
export const displayDate = (date: string) => dateFormat.format(new Date(date));
