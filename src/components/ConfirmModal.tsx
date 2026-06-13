import { X, AlertTriangle } from "lucide-react"

interface ConfirmModalProps {
  title: string
  description: string
  confirmText?: string
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmModal({
  title,
  description,
  confirmText = "Confirmar",
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <div
      className="
        fixed
        inset-0
        z-50
        bg-black/70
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
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900
          p-5
        "
      >
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle
              size={18}
              className="text-red-400"
            />

            <h2 className="font-semibold">
              {title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="
              p-1
              rounded-lg
              hover:bg-zinc-800
            "
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-zinc-400 text-sm mb-6">
          {description}
        </p>

        <button
          onClick={onConfirm}
          className="
            w-full
            rounded-xl
            py-3
            bg-red-500
            font-medium
          "
        >
          {confirmText}
        </button>
      </div>
    </div>
  )
}