"use client"

import type { ChatKitNode, Widget } from "@/lib/types"
import { ChatKitWidgetRenderer } from "./ChatKitWidgetRenderer"

/**
 * Unified widget preview — renders a ChatKit tree if available,
 * otherwise a compact metadata summary.
 *
 * Used in: chat messages, drag previews, grid cards, inline editor.
 *
 * @param widget - The widget descriptor (with type, config, config.chatKitWidget)
 * @param maxHeight - Optional max height constraint (e.g. for chat preview)
 * @param compact - If true, renders a minimal summary even if chatKitWidget is present
 */
export function WidgetPreview({
  widget,
  maxHeight,
  compact = false,
}: {
  widget: Widget | Record<string, unknown>
  maxHeight?: number
  compact?: boolean
}) {
  const config = widget.config as Record<string, unknown> | undefined
  const chatKitWidget = config?.chatKitWidget as ChatKitNode | undefined
  const widgetType = (widget.type as string) ?? "widget"
  const prompt = (config?.prompt as string) ?? widgetType

  // Full ChatKit rendering
  if (chatKitWidget?.type && !compact) {
    return (
      <div
        className="overflow-hidden"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <ChatKitWidgetRenderer
          definition={chatKitWidget}
          onAction={(action) => console.log("Preview action:", action)}
        />
      </div>
    )
  }

  // Compact summary fallback
  const fields = chatKitWidget
    ? Object.entries(chatKitWidget).filter(([k, v]) => k !== "type" && k !== "children" && (typeof v === "string" || typeof v === "number" || typeof v === "boolean"))
    : []

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          {widgetType}
        </span>
        <span className="font-semibold text-zinc-700 dark:text-zinc-300 truncate text-xs">
          {prompt}
        </span>
      </div>
      {fields.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {fields.slice(0, 5).map(([key, val]) => (
            <span key={key} className="rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {key}: {String(val)}
            </span>
          ))}
        </div>
      )}
      <p className="text-[10px] text-blue-600 dark:text-blue-400">Drag to add to dashboard</p>
    </div>
  )
}
