import { Plus } from "lucide-react"

interface FloatingButtonProps {
  onClick: () => void
}

export function FloatingButton({
  onClick,
}: FloatingButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        fixed
        bottom-6
        right-6
        h-14
        w-14
        rounded-full
        bg-indigo-600
        shadow-xl
        flex
        items-center
        justify-center
        active:scale-95
        transition
      "
    >
      <Plus size={28} />
    </button>
  )
}