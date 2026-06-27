import { RotateCcw, Trash2 } from "lucide-react"
import { type Counter } from "../types/counter"
import { getDaysSince } from "../utils/date"

interface CounterCardProps {
  counter: Counter
  onReset: (id: string, currentStreak: number) => void
  onDelete: (counter: Counter) => void
}

export function CounterCard({
  counter,
  onReset,
  onDelete,
}: CounterCardProps) {
  const days = getDaysSince(counter.initDate)

  const formattedDate = new Date(
    counter.initDate
  ).toLocaleDateString()

  return (
    <div
      className="
        rounded-3xl
        border
        border-zinc-800
        bg-linear-to-b
        from-zinc-900
        to-zinc-950
        p-5
      "
    >
      <p className="text-zinc-400 text-sm">
        {counter.title}
      </p>

      <div
        className="
          text-7xl
          font-bold
          leading-none
          my-4
        "
      >
        {days}
      </div>

      <div className="mb-4">
        <span className="text-xs text-zinc-500">
          Desde {formattedDate}
        </span> <br />
        <span className="text-xs text-zinc-500">
          Racha más larga {counter.streak} {counter.streak === 1 ? 'día' : 'días'}
        </span>
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => onReset(counter.id, counter.streak)}
          className="
            p-2
            rounded-xl
            bg-zinc-800
            hover:bg-zinc-700
            transition
          "
        >
          <RotateCcw size={18} />
        </button>

        <button
          onClick={() => onDelete(counter)}
          className="
            p-2
            rounded-xl
            bg-red-500/20
            text-red-400
            hover:bg-red-500/30
            transition
          "
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}