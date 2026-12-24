import { describe, expect, it, vi } from 'vitest'
import { createHistoryStore, HISTORY_KEY } from '../src/lib/history'
import { PROGRESS_KEY } from '../src/lib/progress'

function localStorageStub() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: vi.fn((key: string, raw: string) => { values.set(key, raw) }),
    removeItem: vi.fn((key: string) => { values.delete(key) }),
  }
}

const projects = ['P03', 'P07A', 'P07B', 'OPT-12']
const checks = ['common', 'a', 'b']
const open = (storage = localStorageStub()) => createHistoryStore(projects, checks, () => storage)

describe('Local project and readiness history', () => {
  it('leaves unreported choices absent and never writes on load, export or invalid input', () => {
    const storage = localStorageStub()
    const store = open(storage)
    store.setCurrent(null)
    store.setCurrent('missing')
    store.report('P03', 'work', null)
    store.report('missing', 'work', 'done')
    store.report('P03', 'work', 'pending')
    store.report('P03', 'audit', 'working')
    store.answer('common', null)
    store.answer('missing', 'demonstrate')
    expect(JSON.parse(store.exportJSON())).toEqual({
      source: 'self-reported', schemaVersion: 1, contentRevision: 1, promptRevision: 1,
      current: null, week: null, checks: {}, reports: {},
    })
    expect(storage.setItem).not.toHaveBeenCalled()
    expect(storage.removeItem).not.toHaveBeenCalled()
  })

  it('persists an optional relative week from 1 through 28 independently of current project', () => {
    const storage = localStorageStub()
    const store = open(storage)
    for (const week of [0, -1, 1.1, 29, NaN, Infinity]) store.setWeek(week)
    expect(storage.setItem).not.toHaveBeenCalled()
    store.setWeek(1)
    expect(open(storage).value.week).toBe(1)
    store.setWeek(28)
    store.setCurrent('P07A')
    expect(open(storage).value.week).toBe(28)
    store.setWeek(null)
    expect(open(storage).value).toMatchObject({ week: null, current: 'P07A' })
  })

  it('keeps branch, shared and elective reports independent across switches and reloads', () => {
    const storage = localStorageStub()
    const store = open(storage)
    store.setCurrent('P07A')
    store.report('P07A', 'work', 'working')
    store.answer('a', 'practice')
    const prior = store.value
    store.report('P07A', 'work', 'done')
    store.report('P07A', 'audit', 'pending')
    store.setCurrent('P07B')
    store.report('P07B', 'work', 'working')
    store.report('OPT-12', 'work', 'done')
    store.answer('b', 'demonstrate')
    store.answer('common', 'practice')
    const restored = open(storage)
    expect(restored.mode).toBe('saved')
    expect(restored.value).toEqual(store.value)
    expect(prior.reports).toEqual({ P07A: { work: 'working' } })
    restored.setCurrent(null)
    expect(open(storage).value).toMatchObject({
      current: null,
      reports: { P07A: { work: 'done', audit: 'pending' }, P07B: { work: 'working' }, 'OPT-12': { work: 'done' } },
      checks: { a: 'practice', b: 'demonstrate', common: 'practice' },
    })
  })

  it('clears only the chosen answer and keeps independent audit reports', () => {
    const storage = localStorageStub()
    const store = open(storage)
    store.report('P03', 'work', 'done')
    store.report('P03', 'audit', 'done')
    store.answer('common', 'demonstrate')
    store.report('P03', 'work', null)
    expect(open(storage).value.reports).toEqual({ P03: { audit: 'done' } })
    store.report('P03', 'audit', null)
    store.answer('common', null)
    expect(open(storage).value).toEqual(open().value)
  })

  it('removes only history on explicit reset, leaving the M1 key for its own store', () => {
    const storage = localStorageStub()
    storage.setItem(PROGRESS_KEY, 'M1')
    storage.setItem('other', 'unrelated')
    const store = open(storage)
    store.setCurrent('P03')
    expect(store.reset()).toBe(true)
    expect(storage.getItem(HISTORY_KEY)).toBeNull()
    expect(storage.getItem(PROGRESS_KEY)).toBe('M1')
    expect(storage.getItem('other')).toBe('unrelated')
    expect(store.value).toEqual(open().value)
  })

  it('keeps local edits exportable when the browser denies access', () => {
    const store = createHistoryStore(projects, checks, () => { throw new Error('blocked') })
    store.setCurrent('P03')
    store.answer('a', 'practice')
    expect(store.mode).toBe('memory')
    expect(JSON.parse(store.exportJSON())).toMatchObject({ current: 'P03', checks: { a: 'practice' } })
    expect(store.reset()).toBe(false)
    expect(store.value).toEqual(open().value)
  })

  it('leaves the last successful save in place after a quota failure', () => {
    const storage = localStorageStub()
    const store = open(storage)
    store.setCurrent('P03')
    storage.setItem.mockImplementationOnce(() => { throw new Error('quota') })
    store.setCurrent('P07A')
    store.report('P07A', 'work', 'working')
    expect(store.mode).toBe('memory')
    expect(JSON.parse(store.exportJSON()).current).toBe('P07A')
    expect(open(storage).value).toMatchObject({ current: 'P03', reports: {} })
  })

  it('protects newer work in a second tab from stale writes and resets', () => {
    const storage = localStorageStub()
    const first = open(storage)
    const second = open(storage)
    first.answer('a', 'practice')
    second.setCurrent('P03')
    expect(second.mode).toBe('memory')
    expect(second.reset()).toBe(false)
    expect(open(storage).value).toEqual(first.value)
  })

  it('prevents prototype keys even if the input ID list contains them', () => {
    const storage = localStorageStub()
    const names = ['__proto__', 'constructor', 'toString']
    const store = createHistoryStore(names, names, () => storage)
    for (const name of names) {
      store.setCurrent(name)
      store.report(name, 'work', 'done')
      store.answer(name, 'demonstrate')
    }
    expect(storage.setItem).not.toHaveBeenCalled()
  })

  it.each([
    ['corrupt JSON', '{'],
    ['empty string', ''],
    ['null root', 'null'],
    ['future schema', { schemaVersion: 2 }],
    ['earlier schema', { schemaVersion: 0 }],
    ['changed content', { contentRevision: 3 }],
    ['changed prompts', { promptRevision: 5 }],
    ['unexpected source', { source: 'official' }],
    ['unknown project', { current: 'P00' }],
    ['week outside Phase 1', { week: 29 }],
    ['fractional week', { week: 2.5 }],
    ['week stored as text', { week: '2' }],
    ['missing project', { reports: { removed: { work: 'done' } } }],
    ['unsupported claim', { reports: { P03: { verified: true } } }],
    ['invalid work', { reports: { P03: { work: 'pending' } } }],
    ['invalid audit', { reports: { P03: { audit: 'working' } } }],
    ['incorrect report shape', { reports: [] }],
    ['incorrect answer shape', { checks: null }],
    ['unknown check', { checks: { removed: 'practice' } }],
    ['prototype key', { reports: { ['__proto__']: { work: 'done' } } }],
    ['invalid answer', { checks: { a: 'verified' } }],
  ] as const)('warns and preserves %s for export until reset', (_, invalid) => {
    const storage = localStorageStub()
    const base = open().value
    const raw = typeof invalid === 'string' ? invalid : JSON.stringify({ ...base, ...invalid })
    storage.setItem(HISTORY_KEY, raw)
    const store = open(storage)
    expect(store.mode).toBe('incompatible')
    expect(store.value).toEqual(base)
    store.answer('a', 'practice')
    expect(JSON.parse(store.exportJSON())).toMatchObject({ preservedData: raw, checks: { a: 'practice' } })
    expect(storage.getItem(HISTORY_KEY)).toBe(raw)
    expect(store.reset()).toBe(true)
    expect(store.mode).toBe('saved')
    store.setCurrent('P03')
    expect(open(storage).value.current).toBe('P03')
  })
})
