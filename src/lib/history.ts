import type { Answer } from './progress'

// The existing P03 key continues to own the selected path and its guide responses.
export const HISTORY_KEY = 'nextera-compass:history:v1'

const revision = {
  source: 'self-reported',
  schemaVersion: 1,
  contentRevision: 1,
  promptRevision: 1,
} as const

type Report = { work?: 'working' | 'done', audit?: 'pending' | 'done' }
export type HistoryData = typeof revision & {
  current: string | null
  week: number | null
  reports: Record<string, Report>
  checks: Record<string, Answer>
}
type LocalData = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
type Mode = 'saved' | 'memory' | 'incompatible'

function empty(): HistoryData {
  return { ...revision, current: null, week: null, reports: {}, checks: {} }
}

function validWeek(week: unknown): week is number | null {
  return week === null || (typeof week === 'number' && Number.isInteger(week) && week >= 1 && week <= 28)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isReport(value: unknown): value is Report {
  return isRecord(value) && Object.entries(value).every(([field, state]) =>
    (field === 'work' && (state === 'working' || state === 'done')) ||
    (field === 'audit' && (state === 'pending' || state === 'done')))
}

function isAnswer(value: unknown): value is Answer {
  return value === 'practice' || value === 'demonstrate'
}

function allowedIds(ids: readonly string[]) {
  return new Set(ids.filter(id => id && !(id in Object.prototype)))
}

export function createHistoryStore(
  projectIds: readonly string[],
  checkIds: readonly string[],
  getStorage: () => LocalData = () => window.localStorage,
) {
  const projects = allowedIds(projectIds)
  const prompts = allowedIds(checkIds)
  let value = empty()
  let mode: Mode = 'saved'
  let snapshot: string | null = null

  function valid(data: unknown): data is HistoryData {
    if (!isRecord(data) || Object.keys(data).length !== Object.keys(empty()).length) return false
    if (!Object.entries(revision).every(([key, expected]) => data[key] === expected)) return false
    if (data.current !== null && (typeof data.current !== 'string' || !projects.has(data.current))) return false
    if (!validWeek(data.week)) return false
    return isRecord(data.reports) && isRecord(data.checks) &&
      Object.entries(data.reports).every(([id, report]) => projects.has(id) && isReport(report)) &&
      Object.entries(data.checks).every(([id, answer]) => prompts.has(id) && isAnswer(answer))
  }

  try {
    snapshot = getStorage().getItem(HISTORY_KEY)
    if (snapshot !== null) {
      const data: unknown = JSON.parse(snapshot)
      if (valid(data)) value = data
      else mode = 'incompatible'
    }
  } catch {
    // Keep malformed JSON intact for export. Storage access itself can also fail.
    mode = snapshot === null ? 'memory' : 'incompatible'
  }

  function update(next: HistoryData) {
    value = next
    if (mode !== 'saved') return
    try {
      const storage = getStorage()
      if (storage.getItem(HISTORY_KEY) !== snapshot) {
        mode = 'memory'
        return
      }
      const encoded = JSON.stringify(next)
      storage.setItem(HISTORY_KEY, encoded)
      snapshot = encoded
    } catch {
      mode = 'memory'
    }
  }

  return {
    get value() { return value },
    get mode(): Mode { return mode },
    setCurrent(id: string | null) {
      if (value.current !== id && (id === null || projects.has(id))) update({ ...value, current: id })
    },
    setWeek(week: number | null) {
      if (validWeek(week) && value.week !== week) update({ ...value, week })
    },
    report(id: string, field: keyof Report, state: 'working' | 'pending' | 'done' | null) {
      if (!projects.has(id) || (value.reports[id]?.[field] ?? null) === state) return
      const entry = { ...value.reports[id], [field]: state }
      if (state === null) delete entry[field]
      if (!isReport(entry)) return
      const reports = { ...value.reports }
      if (Object.keys(entry).length) reports[id] = entry
      else delete reports[id]
      update({ ...value, reports })
    },
    answer(id: string, answer: Answer | null) {
      if (!prompts.has(id) || (value.checks[id] ?? null) === answer) return
      const checks = { ...value.checks }
      if (answer === null) delete checks[id]
      else if (isAnswer(answer)) checks[id] = answer
      else return
      update({ ...value, checks })
    },
    exportJSON() {
      const data = mode === 'incompatible' ? { ...value, preservedData: snapshot } : value
      return JSON.stringify(data, null, 2)
    },
    reset() {
      value = empty()
      try {
        const storage = getStorage()
        // Do not delete newer work made in a different tab.
        const latest = storage.getItem(HISTORY_KEY)
        if (latest !== null && latest !== snapshot) {
          if (mode !== 'incompatible') mode = 'memory'
          return false
        }
        storage.removeItem(HISTORY_KEY)
        snapshot = null
        mode = 'saved'
        return true
      } catch {
        if (mode !== 'incompatible') mode = 'memory'
        return false
      }
    },
  }
}
