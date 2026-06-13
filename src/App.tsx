import { useState } from "react"

import { type Counter } from "./types/counter"

import { useCounters } from "./hooks/useCounters"

import { CounterList } from "./components/CounterList"
import { EmptyState } from "./components/EmptyState"
import { FloatingButton } from "./components/FloatingButton"
import { CreateCounterModal } from "./components/CreateCounterModal"
import { ConfirmModal } from "./components/ConfirmModal"

function App() {
  const {
    counters,
    createCounter,
    resetCounter,
    deleteCounter,
  } = useCounters()

  const [showCreateModal, setShowCreateModal] =
    useState(false)

  const [counterToDelete, setCounterToDelete] =
    useState<Counter | null>(null)

  const handleCreate = (title: string) => {
    createCounter(title)
    setShowCreateModal(false)
  }

  const handleConfirmDelete = () => {
    if (!counterToDelete) return

    deleteCounter(counterToDelete.id)
    setCounterToDelete(null)
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="max-w-md mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">
          Mis Contadores
        </h1>

        {counters.length === 0 ? (
          <EmptyState
            onCreate={() =>
              setShowCreateModal(true)
            }
          />
        ) : (
          <CounterList
            counters={counters}
            onReset={resetCounter}
            onDelete={setCounterToDelete}
          />
        )}
      </main>

      <FloatingButton
        onClick={() => setShowCreateModal(true)}
      />

      {showCreateModal && (
        <CreateCounterModal
          onCreate={handleCreate}
          onClose={() =>
            setShowCreateModal(false)
          }
        />
      )}

      {counterToDelete && (
        <ConfirmModal
          title="Eliminar contador"
          description={`¿Eliminar "${counterToDelete.title}"? Esta acción no puede deshacerse.`}
          confirmText="Eliminar"
          onConfirm={handleConfirmDelete}
          onClose={() =>
            setCounterToDelete(null)
          }
        />
      )}
    </div>
  )
}

export default App