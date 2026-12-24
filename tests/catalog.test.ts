import { describe, expect, it } from 'vitest';
import metadata from '../src/content/catalog.json';
import { catalog, catalogSchema } from '../src/lib/catalog';
import { catalogMatch, type Filters } from '../src/lib/filter';
import { projects } from '../src/lib/inventory';

const ids = (filters: Filters) => catalog.filter(item => catalogMatch(item, filters)).map(item => item.id);

describe('Catalog inventory and review boundaries', () => {
  it('adds detail to all 29 records without altering any project identity or baseline field', () => {
    expect(catalog).toHaveLength(29);
    for (const project of projects) {
      expect(catalog.find(item => item.id === project.id)).toMatchObject(project);
    }
    expect(ids({ status: 'Inventory only' })).toHaveLength(0);
    expect(ids({ status:'Draft guide',role:'Core' })).toEqual(projects.filter(p=>p.role!=='Elective').map(p=>p.id));
    expect(ids({ status:'Draft guide',role:'Elective' })).toHaveLength(18);
    expect(ids({ status: 'Draft guide' })).toEqual(projects.map(p=>p.id));
    expect(ids({ status: 'Reviewed guide' })).toEqual([]);
  });

  it('keeps the §5 elective study ranges separate from overview weeks and gross windows', () => {
    const extras = catalog.filter(item => item.role === 'Elective')
      .sort((a,b) => a.id.localeCompare(b.id));
    expect(extras.map(item => item.extraHours)).toEqual([
      [12, 20], [30, 45], [24, 40], [8, 16], [8, 12], [8, 16], [12, 20], [16, 24], [12, 24],
      [12, 20], [16, 28], [12, 20], [12, 24], [20, 32], [16, 24], [20, 32], [16, 28], [24, 40],
    ]);
    expect(catalog.filter(item => item.extraHours === undefined)).toHaveLength(11);
    expect(ids({ duration: '2' })).toEqual(['P06', 'P09', 'OPT-02']);
    expect(ids({ duration: '4' })).toEqual(['P10']);
  });

  it('rejects missing, duplicate, unknown or incomplete records and unsupported claims', () => {
    expect(catalogSchema.safeParse(metadata).success).toBe(true);
    expect(catalogSchema.safeParse(metadata.slice(1)).success).toBe(false);
    for (const edit of [
      { id: metadata[1]!.id }, { id: 'P99' }, { summary: '' }, { prerequisite: ' ' },
      { domains: ['unknown'] }, { status: 'Reviewed guide' }, { extraHours: [1, 2] },
    ]) {
      expect(catalogSchema.safeParse([{ ...metadata[0], ...edit }, ...metadata.slice(1)]).success).toBe(false);
    }
    for (const extraHours of [undefined, [40, 12], [0, 20]]) {
      expect(catalogSchema.safeParse([...metadata.slice(0, -1), { ...metadata.at(-1), extraHours }]).success).toBe(false);
    }
  });
});

describe('Catalog filters', () => {
  it('distinguishes core and branch obligations from official classification', () => {
    expect(ids({ role: 'Core' })).toHaveLength(11);
    expect(ids({ role: 'Elective' })).toHaveLength(18);
    expect(ids({ official: 'Optional', role: 'Core' })).toEqual(['P04', 'P05']);
    expect(ids({ role: 'Progression-required (official optional)' })).toEqual(['P04', 'P05']);
    expect(ids({ official: 'Open', role: 'Elective' })).toEqual(['OPT-02', 'OPT-03']);
    expect(ids({ official: 'Open', role: 'Path A' })).toEqual(['P07A']);
    expect(ids({ official: 'Open', role: 'Path B' })).toEqual(['P07B', 'P08B']);
    expect(ids({ role: 'Elective', family: 'Groupie Tracker', q: 'visualizations' })).toEqual(['OPT-12']);
  });

  it('intersects all filters and can recover from an empty result', () => {
    const filters = {
      q: '  DNS  http ', official: 'Mandatory', role: 'Common core', language: 'Go',
      domain: 'Computer Networking', family: 'ASCII Art', duration: '1', status: 'Draft guide',
    };
    expect(ids(filters)).toEqual(['P03']);
    expect(ids({ ...filters, role: 'Elective' })).toEqual([]);
    expect(ids({ ...filters, language: 'Shell' })).toEqual([]);
    expect(ids({ ...filters, domain: 'Databases' })).toEqual([]);
    expect(ids({ ...filters, family: 'Forum' })).toEqual([]);
    expect(ids({ q: '', role: '', duration: '', official: '', language: '', family: '', domain: '', status: '' })).toHaveLength(29);
  });

  it('finds every ID, original slug and display title and supports technical search terms', () => {
    for (const item of catalog) {
      expect(ids({ q: item.id.toLowerCase() })).toEqual([item.id]);
      expect(ids({ q: item.slug })).toContain(item.id);
      expect(ids({ q: item.title })).toContain(item.id);
    }
    expect(ids({ q: 'Net Cat' })).toEqual(['P07A']);
    expect(ids({ q: 'c' })).toEqual(['OPT-03']);
    expect(ids({ language: 'Shell' })).toEqual(['OPT-01']);
    expect(ids({ q: 'BFS' })).toEqual(['P09']);
    expect(ids({ q: 'DevTools' })).toContain('P03');
    expect(ids({ q: 'not-a-real-topic' })).toEqual([]);
  });
});
