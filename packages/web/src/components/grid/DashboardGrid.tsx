"use client"

import { useMemo } from "react"
import GridLayout from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import { useDashboardStore } from "@/stores/dashboard-store"
import { useUIStore } from "@/stores/ui-store"
import { WidgetCard } from "./WidgetCard"
import { GRID_COLS, ROW_HEIGHT } from "@/lib/types"
import React, { useState } from "react"

export function DashboardGrid() {
  const { tabs, activeTabId, updateLayout, addWidget } = useDashboardStore()
  const { editMode } = useUIStore()
  const activeTab = tabs.find((t) => t.id === activeTabId)
  const widgets = activeTab?.widgets ?? []
  const [isDragging, setIsDragging] = useState(false)

  const layout = useMemo(() => {
    return widgets.map((w) => ({
      i: w.id,
      x: w.gridPosition.x,
      y: w.gridPosition.y,
      w: w.gridPosition.w,
      h: w.gridPosition.h,
      minW: 2,
      minH: 1,
      maxW: 12,
      maxH: 6,
    }))
  }, [widgets])

  const handleLayoutChange = (newLayout: readonly { i: string; x: number; y: number; w: number; h: number }[]) => {
    updateLayout(
      activeTabId,
      newLayout.map((l) => ({ i: l.i, x: l.x, y: l.y, w: l.w, h: l.h }))
    )
  }

  const handleDrop = (
    layout: readonly { i: string; x: number; y: number; w: number; h: number }[],
    item: { i: string; x: number; y: number; w: number; h: number } | undefined,
    e: Event
  ) => {
    e.preventDefault()
    if (!item) return

    const dragEvent = e as unknown as DragEvent
    const widgetDataStr =
      dragEvent.dataTransfer?.getData("application/json") ||
      dragEvent.dataTransfer?.getData("text/plain")

    if (!widgetDataStr) return

    try {
      const partialWidget = JSON.parse(widgetDataStr)
      const widgetId = `widget-${Date.now()}`
      const newWidget = {
        id: widgetId,
        type: partialWidget.type || "dynamic",
        config: partialWidget.config || { prompt: "Dropped widget" },
        gridPosition: { x: item.x, y: item.y, w: item.w, h: item.h },
        chatContext: partialWidget.chatContext || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      addWidget(activeTabId, newWidget)
      // Auto-open inline editor for library widgets
      if (partialWidget.config?.chatKitWidget) {
        useUIStore.getState().setInlineEdit(widgetId)
      }
    } catch (err) {
      console.error("Failed to parse dropped widget", err)
    }
  }

  return (
    <div
      className="relative flex-1 overflow-auto p-4"
      style={{ minHeight: 300 }}
      onDragEnter={() => setIsDragging(true)}
      onDragLeave={() => setIsDragging(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        setIsDragging(false)
        // Handle drop directly when grid is empty (RGL won't fire onDrop with no children)
        if (widgets.length === 0) {
          const widgetDataStr =
            e.dataTransfer?.getData("application/json") ||
            e.dataTransfer?.getData("text/plain")
          if (!widgetDataStr) return
          try {
            const partialWidget = JSON.parse(widgetDataStr)
            const widgetId = `widget-${Date.now()}`
            const newWidget = {
              id: widgetId,
              type: partialWidget.type || "dynamic",
              config: partialWidget.config || { prompt: "Dropped widget" },
              gridPosition: { x: 0, y: 0, w: 4, h: 2 },
              chatContext: partialWidget.chatContext || [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
            addWidget(activeTabId, newWidget)
            if (partialWidget.config?.chatKitWidget) {
              useUIStore.getState().setInlineEdit(widgetId)
            }
          } catch (err) {
            console.error("Failed to parse dropped widget", err)
          }
        }
      }}
    >
      {isDragging && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg border-2 border-dashed border-blue-400 bg-blue-50/50 pointer-events-none">
          <span className="text-blue-600 font-medium">Drop widget here</span>
        </div>
      )}
      {widgets.length === 0 && !isDragging && (
        <div className="flex h-full items-center justify-center">
          <p className="text-lg font-medium text-zinc-400 dark:text-zinc-500">
            Open the Chat panel and drag a widget here, or ask the agent to create one.
          </p>
        </div>
      )}
      <GridLayout
        className="layout"
        layout={layout}
        width={1200}
        gridConfig={{
          cols: GRID_COLS,
          rowHeight: ROW_HEIGHT,
          margin: [16, 16],
          containerPadding: [16, 16],
          maxRows: 1000,
        }}
        dragConfig={{
          enabled: editMode,
          handle: ".widget-drag-handle",
        }}
        resizeConfig={{
          enabled: editMode,
          handles: ["se"],
        }}
        dropConfig={{
          enabled: true,
          defaultItem: { w: 4, h: 2 },
        }}
        onLayoutChange={handleLayoutChange}
        onDrop={handleDrop}
        onDropDragOver={(e: React.DragEvent) => {
          return { w: 4, h: 2 }
        }}
      >
        {widgets.map((widget) => (
          <div key={widget.id}>
            <WidgetCard widget={widget} />
          </div>
        ))}
      </GridLayout>
    </div>
  )
}
