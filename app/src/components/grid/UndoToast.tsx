"use client"

import { useEffect } from "react"
import { useUIStore } from "@/stores/ui-store"
import { useDashboardStore } from "@/stores/dashboard-store"

export function UndoToast() {
  const { undoMessage, undoAction, clearUndo } = useUIStore()
  const { undo } = useDashboardStore()

  useEffect(() => {
    if (!undoMessage) return
    const timer = setTimeout(clearUndo, 5000)
    return () => clearTimeout(timer)
  }, [undoMessage, clearUndo])

  if (!undoMessage) return null

  const handleUndo = () => {
    if (undoAction) {
      undoAction()
    } else {
      undo()
    }
    clearUndo()
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">
      <span>{undoMessage}</span>
      <button
        onClick={handleUndo}
        className="font-medium text-blue-400 hover:text-blue-300 dark:text-blue-600 dark:hover:text-blue-700"
      >
        Undo
      </button>
      <button
        onClick={clearUndo}
        className="text-zinc-400 hover:text-zinc-300 dark:text-zinc-500 dark:hover:text-zinc-600"
      >
        Dismiss
      </button>
    </div>
  )
}
