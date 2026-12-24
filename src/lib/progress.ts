export const PROGRESS_KEY = 'nextera-compass:p03:v1'

// Change promptRevision when changes to an evidence prompt warrant a fresh answer.
const revision = {
  source: 'self-reported',
  schemaVersion: 1,
  contentRevision: 1,
  promptRevision: 1,
} as const

export type Answer = 'practice' | 'demonstrate'
export type Progress = typeof revision & {
  project: string
  path: 'A' | 'B' | null
  answers: Record<string, Answer>
}

type Mode = 'saved' | 'memory' | 'incompatible'
type LocalData = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

export function summarize(ids: readonly string[], answers: Progress['answers']) {
  const gaps = ids.filter(id => answers[id] === 'practice')
  const unanswered = ids.filter(id => !isAnswer(answers[id]))
  const complete = ids.length > 0 && unanswered.length === 0
  return { gaps, unanswered, complete, canSuggestNext: complete && gaps.length === 0 }
}

function empty(project: string): Progress {
  return { ...revision, project, path: null, answers: {} }
}

function isAnswer(value: unknown): value is Answer {
  return value === 'practice' || value === 'demonstrate'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function restore(raw: string, prompts: Set<string>, project: string): Progress | undefined {
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return
  }
  if (!isRecord(data) || data.project !== project || Object.keys(data).length !== Object.keys(empty(project)).length) return
  if (!Object.entries(revision).every(([key, value]) => data[key] === value)) return
  if (data.path !== null && data.path !== 'A' && data.path !== 'B') return
  if (!isRecord(data.answers)) return
  const result = empty(project)
  result.path = data.path
  for (const [id, answer] of Object.entries(data.answers)) {
    if (!prompts.has(id) || !isAnswer(answer)) return
    result.answers[id] = answer
  }
  return result
}

export function createProgressStore(
  promptIds: readonly string[],
  getStorage: () => LocalData = () => window.localStorage,
  project = 'P03',
) {
  const key = project === 'P03' ? PROGRESS_KEY : 'nextera-compass:'+project.toLowerCase()+':v1'
  const prompts = new Set(promptIds)
  let value = empty(project)
  let mode: Mode = 'saved'
  let snapshot: string | null = null

  // Even access to the localStorage property can throw in a restricted browser.
  try {
    snapshot = getStorage().getItem(key)
    if (snapshot !== null) {
      const restored = restore(snapshot, prompts, project)
      if (restored) value = restored
      else mode = 'incompatible'
    }
  } catch {
    mode = 'memory'
  }

  function update(next: Progress) {
    value = next
    if (mode !== 'saved') return
    try {
      const storage = getStorage()
      // Another tab may have reset the guide or saved a newer revision.
      if (storage.getItem(key) !== snapshot) {
        mode = 'memory'
        return
      }
      const encoded = JSON.stringify(value)
      storage.setItem(key, encoded)
      snapshot = encoded
    } catch {
      mode = 'memory'
    }
  }

  return {
    get value() { return value },
    get mode(): Mode { return mode },
    setPath(path: Progress['path']) {
      if (value.path !== path) update({ ...value, path })
    },
    answer(id: string, answer: Answer | null) {
      if (!prompts.has(id) || (answer !== null && !isAnswer(answer))) return
      if ((value.answers[id] ?? null) === answer) return
      const answers = { ...value.answers }
      if (answer === null) delete answers[id]
      else answers[id] = answer
      update({ ...value, answers })
    },
    exportJSON() {
      // Store the original string intact even if the previous JSON was malformed.
      const data = mode === 'incompatible' ? { ...value, preservedData: snapshot } : value
      return JSON.stringify(data, null, 2)
    },
    reset() {
      value = empty(project)
      try {
        const storage = getStorage()
        const latest = storage.getItem(key)
        if (latest !== null && latest !== snapshot) {
          if (mode !== 'incompatible') mode = 'memory'
          return false
        }
        storage.removeItem(key)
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
