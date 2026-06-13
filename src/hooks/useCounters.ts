import { useEffect, useState } from "react"
import { type Counter } from "../types/counter" 
import { loadCounters, saveCounters } from "../utils/storage"

export function useCounters() {
  const [counters, setCounters] = useState<Counter[]>([])

  useEffect(() => {
    setCounters(loadCounters())
  }, [])

  useEffect(() => {
    saveCounters(counters)
  }, [counters])

  const createCounter = (title: string) => {
    const newCounter: Counter = {
      id: crypto.randomUUID(),
      title,
      initDate: Date.now(),
    }

    setCounters((prev) => [...prev, newCounter])
  }

  const resetCounter = (id: string) => {
    setCounters((prev) =>
      prev.map((counter) =>
        counter.id === id
          ? {
              ...counter,
              initDate: Date.now(),
            }
          : counter
      )
    )
  }

  const deleteCounter = (id: string) => {
    setCounters((prev) =>
      prev.filter((counter) => counter.id !== id)
    )
  }

  return {
    counters,
    createCounter,
    resetCounter,
    deleteCounter,
  }
}