import { describe, expect, it, vi } from 'vitest'
import { createProgressStore, PROGRESS_KEY, summarize } from '../src/lib/progress'
import { guide } from '../src/lib/guide'

const prompts = ['prior-renderer', 'http', 'validation']

function fakeStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: vi.fn((key: string, value: string) => { data.set(key, value) }),
    removeItem: vi.fn((key: string) => { data.delete(key) }),
  }
}

describe('Advisory next step', () => {
  it('keeps gaps in study order, distinct from unknown answers', () => {
    expect(summarize(prompts, { validation: 'practice', http: 'practice' })).toEqual({
      gaps: ['http', 'validation'],
      unanswered: ['prior-renderer'],
      complete: false,
      canSuggestNext: false,
    })
  })

  it('finishing a self-check with a gap does not suggest moving on', () => {
    const result = summarize(prompts, {
      'prior-renderer': 'demonstrate', http: 'practice', validation: 'demonstrate',
    })
    expect(result.complete).toBe(true)
    expect(result.canSuggestNext).toBe(false)
  })

  it('requires every current prompt including prior knowledge before suggesting P04 review', () => {
    const answered = { http: 'demonstrate', validation: 'demonstrate' } as const
    expect(summarize([], {}).canSuggestNext).toBe(false)
    expect(summarize(prompts, answered).canSuggestNext).toBe(false)
    expect(summarize(prompts, { ...answered, 'prior-renderer': 'demonstrate' }).canSuggestNext).toBe(true)
  })
})

describe('P03 progress', () => {
  it('uses the current guide revision so changed content cannot silently inherit responses', () => {
    expect(createProgressStore(prompts, fakeStorage).value.contentRevision).toBe(guide.revision)
  })
  it('browsing, ignored prompt IDs and exporting do not modify storage', () => {
    const storage = fakeStorage()
    const store = createProgressStore(prompts, () => storage)
    store.answer('unknown', 'practice')
    store.answer('http', null)
    store.setPath(null)
    expect(JSON.parse(store.exportJSON())).toMatchObject({
      project: 'P03', source: 'self-reported', path: null, answers: {},
      schemaVersion: 1, contentRevision: 1, promptRevision: 1,
    })
    expect(storage.setItem).not.toHaveBeenCalled()
    expect(storage.removeItem).not.toHaveBeenCalled()
  })

  it('persists edits and path switches without changing another prompt or a previous snapshot', () => {
    const storage = fakeStorage()
    const store = createProgressStore(prompts, () => storage)
    store.setPath('A')
    store.answer('http', 'practice')
    const before = store.value
    store.answer('http', 'demonstrate')
    store.answer('validation', 'practice')
    store.answer('validation', null)
    store.setPath('B')
    expect(before).toMatchObject({ path: 'A', answers: { http: 'practice' } })
    const restored = createProgressStore(prompts, () => storage)
    expect(restored.value.path).toBe('B')
    expect(restored.value.answers).toEqual({ http: 'demonstrate' })
    expect(restored.mode).toBe('saved')
  })

  it('clears only the P03 key on reset', () => {
    const storage = fakeStorage()
    storage.setItem('other', 'untouched')
    const store = createProgressStore(prompts, () => storage)
    store.setPath('B')
    store.answer('http', 'practice')
    expect(store.reset()).toBe(true)
    expect(storage.getItem(PROGRESS_KEY)).toBeNull()
    expect(storage.getItem('other')).toBe('untouched')
    expect(store.value).toMatchObject({ path: null, answers: {} })
    expect(store.exportJSON()).not.toContain('untouched')
  })

  it('keeps the study session usable if the browser denies access', () => {
    const store = createProgressStore(prompts, () => { throw new Error('Access denied') })
    store.answer('http', 'practice')
    expect(store.mode).toBe('memory')
    expect(JSON.parse(store.exportJSON()).answers).toEqual({ http: 'practice' })
    expect(store.reset()).toBe(false)
    expect(store.value.answers).toEqual({})
  })

  it('keeps the previous save and exports current changes if the quota is exceeded', () => {
    const storage = fakeStorage()
    const store = createProgressStore(prompts, () => storage)
    store.setPath('B')
    const saved = storage.getItem(PROGRESS_KEY)
    storage.setItem.mockImplementationOnce(() => { throw new Error('Quota exceeded') })
    store.answer('http', 'practice')
    expect(store.mode).toBe('memory')
    expect(storage.getItem(PROGRESS_KEY)).toBe(saved)
    expect(JSON.parse(store.exportJSON()).answers).toEqual({ http: 'practice' })
  })

  it('does not overwrite a change made from a second tab', () => {
    const storage = fakeStorage()
    const first = createProgressStore(prompts, () => storage)
    const second = createProgressStore(prompts, () => storage)
    first.setPath('A')
    second.setPath('B')
    expect(second.mode).toBe('memory')
    expect(second.value.path).toBe('B')
    expect(createProgressStore(prompts, () => storage).value.path).toBe('A')
  })

  it.each([
    ['malformed JSON', '{'],
    ['invalid shape', 'null'],
    ['future schema', { schemaVersion: 2 }],
    ['changed learning content', { contentRevision: 2 }],
    ['changed prompts', { promptRevision: 2 }],
    ['invalid path', { path: 'C' }],
    ['unrecognized prompt', { answers: { removed: 'demonstrate' } }],
    ['invalid self-report', { answers: { http: 'verified' } }],
    ['invalid answer format', { answers: [] }],
  ] as const)('protects %s from overwrite until explicit reset', (_, invalid) => {
    const storage = fakeStorage()
    const base = createProgressStore(prompts, () => storage).value
    const raw = typeof invalid === 'string' ? invalid : JSON.stringify({ ...base, ...invalid })
    storage.setItem(PROGRESS_KEY, raw)
    const store = createProgressStore(prompts, () => storage)
    expect(store.mode).toBe('incompatible')
    expect(store.value.answers).toEqual({})
    store.answer('validation', 'practice')
    expect(storage.getItem(PROGRESS_KEY)).toBe(raw)
    expect(JSON.parse(store.exportJSON())).toMatchObject({
      preservedData: raw, answers: { validation: 'practice' },
    })
    expect(store.reset()).toBe(true)
    expect(store.mode).toBe('saved')
    store.setPath('A')
    expect(createProgressStore(prompts, () => storage).value.path).toBe('A')
  })
})
