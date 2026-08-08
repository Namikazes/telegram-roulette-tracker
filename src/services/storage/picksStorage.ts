import { getTelegramWebApp } from '../telegram/telegram'

const STORAGE_KEY = 'roulette_picks_v1'
const MAX_HISTORY = 300
const CLOUD_TIMEOUT_MS = 800
// CloudStorage was added in Telegram WebApp Bot API 6.9.
const MIN_CLOUD_STORAGE_VERSION = '6.9'

const isValidPicks = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((n) => Number.isInteger(n) && n >= 0 && n <= 36)

const parsePicks = (raw: string | null | undefined): number[] => {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return isValidPicks(parsed) ? parsed : []
  } catch {
    return []
  }
}

const getUsableCloudStorage = () => {
  const tg = getTelegramWebApp()
  if (!tg?.CloudStorage) return undefined
  if (tg.isVersionAtLeast && !tg.isVersionAtLeast(MIN_CLOUD_STORAGE_VERSION)) return undefined
  return tg.CloudStorage
}

const loadFromLocal = () => parsePicks(localStorage.getItem(STORAGE_KEY))

export const loadPicks = (): Promise<number[]> => {
  const cloudStorage = getUsableCloudStorage()

  if (!cloudStorage) {
    return Promise.resolve(loadFromLocal())
  }

  return new Promise((resolve) => {
    let settled = false
    const finish = (picks: number[]) => {
      if (settled) return
      settled = true
      resolve(picks)
    }

    // Guards against environments that declare CloudStorage but never invoke the callback.
    const timeout = setTimeout(() => finish(loadFromLocal()), CLOUD_TIMEOUT_MS)

    try {
      cloudStorage.getItem(STORAGE_KEY, (error, value) => {
        clearTimeout(timeout)
        finish(error ? loadFromLocal() : parsePicks(value))
      })
    } catch {
      clearTimeout(timeout)
      finish(loadFromLocal())
    }
  })
}

export const savePicks = (picks: number[]): void => {
  const trimmed = picks.slice(-MAX_HISTORY)
  const serialized = JSON.stringify(trimmed)

  localStorage.setItem(STORAGE_KEY, serialized)

  try {
    getUsableCloudStorage()?.setItem(STORAGE_KEY, serialized)
  } catch {
    // localStorage already has the data; CloudStorage sync is best-effort.
  }
}
