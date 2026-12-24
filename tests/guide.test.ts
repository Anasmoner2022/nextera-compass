import { describe, expect, it } from 'vitest';
import { guide, guideSchema } from '../src/lib/guide';

describe('P03 study material', () => {
  it('requires separate public sources and keeps applicability and editorial approval pending', () => {
    const { sources, topics } = guide;
    expect(guide.status).toBe('Draft');
    expect(sources.campusRevision).toBeNull();
    expect(sources.subject).toMatch(/ascii-art-web\/README\.md$/);
    expect(sources.audit).toMatch(/ascii-art-web\/audit\/README\.md$/);
    for (const change of [
      { status: 'Approved' },
      { sources: { ...sources, subject: sources.audit } },
      { sources: { ...sources, audit: '' } },
      { sources: { ...sources, checked: 'unknown' } },
      { topics: topics.slice(1) },
      { ai: [] },
    ]) expect(guideSchema.safeParse({ ...guide, ...change }).success).toBe(false);
  });

  it('keeps the six group prompts at the depths in the Master §9.2 example', () => {
    expect(guide.topics.map(topic => [topic.id, topic.depth])).toEqual([
      ['NW-01', 'L2'], ['NW-02', 'L2'], ['NW-04', 'L2'],
      ['BE-01', 'L3'], ['WS-02', 'L3'], ['TD-03', 'L3'],
    ]);
  });

  it('pairs each gap with a matching essential resource and independent practice', () => {
    for (const topic of guide.topics) {
      expect(topic.practice).toBeTruthy();
      expect(topic.question).toMatch(/\?$/);
      const readings = guide.resources.filter(link => topic.resources.includes(link.id));
      expect(readings).toContainEqual(expect.objectContaining({ priority: 'Essential', level: topic.depth }));
    }
    for (const reading of guide.resources) {
      expect(guide.topics.some(topic => topic.resources.includes(reading.id))).toBe(true);
      expect(reading.minutes).toBeNull();
      expect(reading.status).toBe('Editorial review pending');
    }
  });

  it('links only P03 preparation for the two relevant common checkpoints', () => {
    expect(guide.checkpoints.map(cp => [cp.id, cp.week, cp.topics])).toEqual([
      ['CP03', 6, ['NW-01']], ['CP04', 8, ['NW-04']],
    ]);
  });

  it('rejects duplicate IDs, dangling links and undeclared scoring data', () => {
    for (const key of ['topics', 'resources', 'checkpoints'] as const) {
      const entries = guide[key];
      const duplicate = [entries[0], ...entries.slice(0, -1)];
      expect(guideSchema.safeParse({ ...guide, [key]: duplicate }).success).toBe(false);
    }
    const badTopic = (fields: Record<string, unknown>) =>
      guideSchema.safeParse({ ...guide, topics: [{ ...guide.topics[0], ...fields }, ...guide.topics.slice(1)] }).success;
    expect(badTopic({})).toBe(true);
    expect(badTopic({ related: ['nonexistent'] })).toBe(false);
    expect(badTopic({ resources: ['uri-authority', 'missing'] })).toBe(false);
    expect(badTopic({ resources: ['http-flow'] })).toBe(false);
    expect(badTopic({ resources: ['http-flow', 'uri-authority'] })).toBe(false);
    expect(badTopic({ resources: ['go-server'] })).toBe(false);
    expect(badTopic({ mastery: true })).toBe(false);
    const wrongLink = { ...guide.checkpoints[0], topics: ['DS-02'] };
    expect(guideSchema.safeParse({ ...guide, checkpoints: [wrongLink, guide.checkpoints[1]] }).success).toBe(false);
  });

  it('rejects untrusted URL schemes and guessed approval claims', () => {
    for (const patch of [{ url: 'data:text/plain,test' }, { status: 'Verified' }]) {
      const resources = [{ ...guide.resources[0], ...patch }, ...guide.resources.slice(1)];
      expect(guideSchema.safeParse({ ...guide, resources }).success).toBe(false);
    }
  });
});
