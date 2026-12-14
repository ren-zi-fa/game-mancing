import type { FishId } from './fish'

export interface SaveData {
  version: 1
  points: number
  bestCatch: number
  totalCatches: number
  collection: Record<FishId, number>
  muted: boolean
}

const STORAGE_KEY = 'mancing-mania-save-v1'

export function emptyCollection(): Record<FishId, number> {
  return { mas: 0, torut: 0, buntal: 0, koi: 0, piranha: 0 }
}

export function emptySave(): SaveData {
  return {
    version: 1,
    points: 0,
    bestCatch: 0,
    totalCatches: 0,
    collection: emptyCollection(),
    muted: false,
  }
}

export function loadSave(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptySave()
    const parsed = JSON.parse(raw) as Partial<SaveData>
    const base = emptySave()
    return {
      ...base,
      points: Number.isFinite(parsed.points) ? Math.max(0, Number(parsed.points)) : 0,
      bestCatch: Number.isFinite(parsed.bestCatch)
        ? Math.max(0, Number(parsed.bestCatch))
        : 0,
      totalCatches: Number.isFinite(parsed.totalCatches)
        ? Math.max(0, Number(parsed.totalCatches))
        : 0,
      collection: { ...base.collection, ...(parsed.collection ?? {}) },
      muted: Boolean(parsed.muted),
    }
  } catch {
    return emptySave()
  }
}

export function persistSave(save: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save))
  } catch {
    // Storage can be blocked (private mode, quota). The game still works.
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore unavailable storage.
  }
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value)
}
