"use client"

import type { Widget } from "@/lib/types"
import { WidgetPreview } from "@/components/chatkit/WidgetPreview"

export function WidgetContent({ widget }: { widget: Widget }) {
  if (!widget.config) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500 text-sm italic">
        Empty config
      </div>
    )
  }

  return (
    <div className="h-full overflow-auto p-3">
      <WidgetPreview widget={widget} />
    </div>
  )
}
