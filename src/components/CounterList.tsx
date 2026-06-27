import { type Counter } from "../types/counter"
import { CounterCard } from "./CounterCard"

interface CounterListProps {
  counters: Counter[]
  onReset: (id: string, currentStreak: number) => void
  onDelete: (counter: Counter) => void
}

export function CounterList({
  counters,
  onReset,
  onDelete,
}: CounterListProps) {
  return (
    <div className="space-y-4">
      {counters.map((counter) => (
        <CounterCard
          key={counter.id}
          counter={counter}
          onReset={onReset}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}