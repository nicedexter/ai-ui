"use client"

import { useState, useRef } from "react"
import { useDashboardStore } from "@/stores/dashboard-store"

export function TabBar() {
  const { tabs, activeTabId, setActiveTab, addTab, removeTab, renameTab, reorderTabs, moveWidgetToTab, addWidget } =
    useDashboardStore()
  const [editingTabId, setEditingTabId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [dropTargetTabId, setDropTargetTabId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDoubleClick = (tabId: string, name: string) => {
    setEditingTabId(tabId)
    setEditValue(name)
    setTimeout(() => inputRef.current?.select(), 0)
  }

  const handleRenameSubmit = (tabId: string) => {
    if (editValue.trim()) {
      renameTab(tabId, editValue.trim())
    }
    setEditingTabId(null)
  }

  const handleContextMenu = (e: React.MouseEvent, tabId: string) => {
    e.preventDefault()
    if (tabs.length <= 1) return
    const tab = tabs.find((t) => t.id === tabId)
    const hasWidgets = tab && tab.widgets.length > 0
    const msg = hasWidgets
      ? `This tab contains ${tab.widgets.length} widgets. Delete anyway?`
      : "Delete this tab?"
    if (confirm(msg)) {
      removeTab(tabId)
    }
  }

  return (
    <div className="flex items-center gap-1">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData("tab-reorder", index.toString())
            e.dataTransfer.setData("text/plain", index.toString())
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setDropTargetTabId(tab.id)
          }}
          onDragLeave={() => setDropTargetTabId(null)}
          onDrop={(e) => {
            setDropTargetTabId(null)
            // Tab reorder
            if (e.dataTransfer.types.includes("tab-reorder")) {
              const from = parseInt(e.dataTransfer.getData("text/plain"), 10)
              const to = index
              if (!isNaN(from) && from !== to) {
                reorderTabs(from, to)
              }
              return
            }
            // Widget drop on tab
            const widgetData = e.dataTransfer.getData("application/json")
            if (widgetData) {
              try {
                const parsed = JSON.parse(widgetData)
                if (parsed.id && tab.id !== activeTabId) {
                  // Existing widget — move it to this tab
                  moveWidgetToTab(activeTabId, parsed.id, tab.id)
                } else if (!parsed.id && parsed.type) {
                  // New widget from chat — add it to this tab
                  const widgetId = `widget-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
                  addWidget(tab.id, {
                    id: widgetId,
                    type: parsed.type || "dynamic",
                    config: parsed.config || { prompt: "Dropped widget" },
                    gridPosition: { x: 0, y: 0, w: 4, h: 2 },
                    chatContext: parsed.chatContext || [],
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  })
                }
              } catch { /* ignore */ }
            }
          }}
          onClick={() => setActiveTab(tab.id)}
          onDoubleClick={() => handleDoubleClick(tab.id, tab.name)}
          onContextMenu={(e) => handleContextMenu(e, tab.id)}
          className={`relative rounded-md px-3 py-1 text-sm transition-colors ${
            dropTargetTabId === tab.id
              ? "ring-2 ring-blue-400 bg-blue-50 dark:bg-blue-900/30"
              : tab.id === activeTabId
                ? "bg-zinc-200 font-medium text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
          }`}
        >
          {editingTabId === tab.id ? (
            <input
              ref={inputRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={() => handleRenameSubmit(tab.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRenameSubmit(tab.id)
                if (e.key === "Escape") setEditingTabId(null)
              }}
              className="w-20 bg-transparent text-sm outline-none"
              autoFocus
            />
          ) : (
            <span className="max-w-[100px] truncate">{tab.name}</span>
          )}
        </button>
      ))}
      <button
        onClick={addTab}
        className="rounded-md px-2 py-1 text-sm text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800"
      >
        +
      </button>
    </div>
  )
}
