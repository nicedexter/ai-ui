import { ReactNode } from "react"
import { Widget } from "@/lib/types"

export function DraggablePreview({
  widget,
  children
}: {
  widget: Partial<Widget>,
  children: ReactNode
}) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    // Required for Firefox
    e.dataTransfer.effectAllowed = "copy"
    // Encode the widget data
    e.dataTransfer.setData("application/json", JSON.stringify(widget))

    // Fallback for some browsers that require text/plain
    e.dataTransfer.setData("text/plain", JSON.stringify(widget))
  }

  return (
    <div
      className="draggable-preview cursor-grab active:cursor-grabbing border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-lg p-2 shadow-sm"
      draggable={true}
      onDragStart={handleDragStart}
    >
      <div className="text-xs text-zinc-500 mb-2 truncate font-medium">
        Drag to dashboard...
      </div>
      <div className="pointer-events-none">
        {children}
      </div>
    </div>
  )
}
