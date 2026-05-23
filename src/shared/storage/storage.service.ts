import { z } from "zod"

export const STORAGE_KEYS = {
  SALARY: "lufinance:salary",
  RESERVES: "lufinance:reserves",
  EXPENSES: "lufinance:expenses",
} as const

function get<T>(key: string, schema: z.ZodType<T>, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    const result = schema.safeParse(parsed)
    return result.success ? result.data : fallback
  } catch {
    return fallback
  }
}

function set<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

function remove(key: string): void {
  localStorage.removeItem(key)
}

export const storageService = { get, set, remove }
