import { type Counter } from "../types/counter"

const STORAGE_KEY = "day-counters"

export function loadCounters(): Counter[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)

    if (!data) {
      return []
    }

    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveCounters(counters: Counter[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(counters)
  )
}