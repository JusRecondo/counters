interface EmptyStateProps {
  onCreate: () => void
}

export function EmptyState({
  onCreate,
}: EmptyStateProps) {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-center
        py-24
        text-center
      "
    >
      <p className="text-zinc-400">
        Todavía no creaste contadores
      </p>

      <button
        onClick={onCreate}
        className="
          mt-4
          px-4
          py-2
          rounded-lg
          bg-indigo-600
        "
      >
        Crear contador
      </button>
    </div>
  )
}