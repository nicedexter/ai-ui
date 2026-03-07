"use client"

import { useUIStore } from "@/stores/ui-store"
import { TabBar } from "./TabBar"

export function Header() {
  const { sidebarOpen, toggleSidebar, editMode, toggleEditMode } = useUIStore()

  return (
    <header className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Page Builder
        </h1>
      </div>

      <div className="flex-1 px-4">
        <TabBar />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleEditMode}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            editMode
              ? "bg-amber-500 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          {editMode ? "Done" : "Layout"}
        </button>
        <button
          onClick={toggleSidebar}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            sidebarOpen
              ? "bg-blue-600 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          Chat
        </button>
      </div>
    </header>
  )
}
