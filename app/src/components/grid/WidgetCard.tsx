"use client"

import { useUIStore } from "@/stores/ui-store"
import type { Widget } from "@/lib/types"
import { WidgetContent } from "./WidgetContent"
import { InlineEditor } from "./InlineEditor"
import { useDashboardStore } from "@/stores/dashboard-store"

interface WidgetCardProps {
  widget: Widget
}

export function WidgetCard({ widget }: WidgetCardProps) {
  const { editMode, setInlineEdit, inlineEditWidgetId } = useUIStore()
  const { activeTabId, removeWidget, duplicateWidget } = useDashboardStore()
  const isEditing = inlineEditWidgetId === widget.id

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="widget-drag-handle flex items-center justify-between border-b border-zinc-100 px-3 py-2 dark:border-zinc-800">
        <span className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {widget.config.prompt || "Widget"}
        </span>
        {editMode && (
          <div className="flex items-center gap-1">
            <button
              draggable
              onDragStart={(e) => {
                e.stopPropagation()
                e.dataTransfer.setData("application/json", JSON.stringify(widget))
                e.dataTransfer.effectAllowed = "move"
              }}
              className="rounded-md px-1.5 py-0.5 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 cursor-grab active:cursor-grabbing"
              title="Drag to another tab"
            >
              ↗
            </button>
            <button
              onClick={() => duplicateWidget(activeTabId, widget.id)}
              className="rounded-md px-1.5 py-0.5 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
              title="Duplicate"
            >
              ⧉
            </button>
            <button
              onClick={() => setInlineEdit(isEditing ? null : widget.id)}
              className={`rounded-md px-1.5 py-0.5 text-xs ${isEditing ? "bg-blue-600 text-white" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"}`}
              title="Edit"
            >
              ✎
            </button>
            <button
              onClick={() => {
                removeWidget(activeTabId, widget.id)
                useUIStore.getState().showUndo(`Removed "${widget.config.prompt || "Widget"}"`, () => {
                  useDashboardStore.getState().undo()
                })
              }}
              className="rounded-md px-1.5 py-0.5 text-xs text-zinc-500 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30"
              title="Remove"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <WidgetContent widget={widget} />
      </div>

      {/* Inline Editor */}
      {isEditing && <InlineEditor widget={widget} />}
    </div>
  )
}
