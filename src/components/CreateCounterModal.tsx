import { useState } from "react"
import { X } from "lucide-react"

interface CreateCounterModalProps {
  onCreate: (title: string) => void
  onClose: () => void
}

export function CreateCounterModal({
  onCreate,
  onClose,
}: CreateCounterModalProps) {
  const [title, setTitle] = useState("")

  const handleCreate = () => {
    const trimmed = title.trim()

    if (!trimmed) {
      return
    }

    onCreate(trimmed)
  }

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        backdrop-blur-sm
        flex
        items-center
        justify-center
        p-4
      "
    >
      <div
        className="
          w-full
          max-w-sm
          bg-zinc-900
          border
          border-zinc-800
          rounded-2xl
          p-5
        "
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">
            Nuevo contador
          </h2>

          <button
            onClick={onClose}
            className="
              p-1
              rounded
              hover:bg-zinc-800
            "
          >
            <X size={18} />
          </button>
        </div>

        <input
          autoFocus
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          placeholder="Ej: Días sin delivery"
          className="
            w-full
            rounded-xl
            bg-zinc-800
            border
            border-zinc-700
            p-3
            outline-none
            mb-4
          "
        />

        <button
          onClick={handleCreate}
          className="
            w-full
            bg-indigo-600
            py-3
            rounded-xl
            font-medium
          "
        >
          Crear contador
        </button>
      </div>
    </div>
  )
}