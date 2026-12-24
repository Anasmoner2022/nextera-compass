import { describe, expect, it } from 'vitest';
import inventory from '../src/content/inventory.json';
import { groups, inventorySchema, paths, projects } from '../src/lib/inventory';

describe('Phase 1 references for the P03 guide', () => {
  it('retains the approved identities, including source casing and spelling', () => {
    const byId = [...projects].sort((a, b) => a.id.localeCompare(b.id));
    expect(byId.map(({ slug }) => slug)).toEqual([
      'Git', 'push-swap', 'atm-management-system', 'ascii-art-color', 'ascii-art-output',
      'ascii-art-fs', 'ascii-art-justify', 'ascii-art-reverse', 'ascii-art-web-export-file',
      'groupie-tracker-filters', 'groupie-tracker-geolocalization', 'groupie-tracker-vizualisations',
      'groupie-tracker-search-bar', 'forum-authentication', 'forum-image-upload', 'forum-security',
      'forum-moderation', 'forum-advanced-features', 'go-reloaded', 'ascii-art', 'ascii-art-web',
      'ascii-art-web-stylize', 'ascii-art-web-dockerize', 'groupie-tracker', 'net-cat',
      'tetris-optimizer', 'my-ls-1', 'lem-in', 'forum',
    ]);
  });

  it('keeps official requirements separate from progression roles', () => {
    const official = (status: string) => projects.filter(p => p.official === status).map(p => p.id).sort();
    expect(official('Mandatory')).toEqual(['P01', 'P02', 'P03', 'P06', 'P09', 'P10']);
    expect(official('Open')).toEqual(['OPT-02', 'OPT-03', 'P07A', 'P07B', 'P08B']);
    expect(official('Optional')).toHaveLength(18);
    expect(projects.filter(p => p.role === 'Elective')).toHaveLength(18);
    expect(projects.filter(p => p.role.startsWith('Progression-required')).map(p => p.id).sort())
      .toEqual(['P04', 'P05']);
    expect(projects.find(p => p.id === 'P03')).toMatchObject({
      title: 'ASCII Art Web', language: 'Go', team: '2–3', weeks: 1, learningDays: 7, auditDays: 5,
    });
  });

  it('preserves both ordered project sequences, excluding the other branch and electives', () => {
    const common = ['P01', 'P02', 'P03', 'P04', 'P05', 'P06'];
    expect(paths.A).toEqual([...common, 'P07A', 'P09', 'P10']);
    expect(paths.B).toEqual([...common, 'P07B', 'P08B', 'P09', 'P10']);
    expect(new Set([...paths.A, ...paths.B]).size).toBe(11);
  });

  it('references only the P03 and CP03/04 groups in this slice', () => {
    expect(Object.keys(groups).sort()).toEqual([
      'AL-01', 'AL-02', 'AL-03', 'BE-01', 'BE-02', 'BE-03', 'DM-01', 'DM-02',
      'DM-06', 'DS-02', 'DS-09', 'FE-05', 'FE-06', 'NW-01', 'NW-02', 'NW-03',
      'NW-04', 'NW-10', 'NW-11', 'SA-03', 'TD-03', 'WS-01', 'WS-02', 'WS-05',
    ]);
  });

  it.each(['id', 'slug'] as const)('rejects duplicate project %s values', key => {
    const invalid = structuredClone(inventory);
    invalid.projects[1]![key] = invalid.projects[0]![key];
    expect(inventorySchema.safeParse(invalid).success).toBe(false);
  });

  it.each(['P99', 'OPT-12', 'P07B', 'P09'])('rejects %s in place of the Path A project', id => {
    const invalid = structuredClone(inventory);
    invalid.paths.A[6] = id;
    expect(inventorySchema.safeParse(invalid).success).toBe(false);
  });

  it('requires both gross windows on core references and excludes them on electives', () => {
    const invalid = structuredClone(inventory);
    delete invalid.projects.find(p => p.id === 'P03')!.auditDays;
    invalid.projects.find(p => p.id === 'OPT-01')!.learningDays = 1;
    const result = inventorySchema.safeParse(invalid);
    expect(result.error?.issues.map(issue => issue.path.at(-1))).toEqual(['auditDays', 'learningDays']);
  });
});
