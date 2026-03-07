import { DraggablePreview } from "./DraggablePreview"
import type { Widget } from "@/lib/types"

// Sample static widgets for the library
const SAMPLE_WIDGETS: Widget[] = [
  {
    id: "sample-1",
    type: "chart",
    config: {
      prompt: "Sample Bar Chart",
      chatKitWidget: { type: "bar", data: [] },
    },
    gridPosition: { x: 0, y: 0, w: 4, h: 2 },
    chatContext: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "sample-2",
    type: "metrics",
    config: {
      prompt: "Key Metrics",
      chatKitWidget: { type: "metrics", values: [] },
    },
    gridPosition: { x: 0, y: 0, w: 4, h: 2 },
    chatContext: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "sample-3",
    type: "table",
    config: {
      prompt: "Data Table",
      chatKitWidget: { type: "table", rows: [] },
    },
    gridPosition: { x: 0, y: 0, w: 4, h: 2 },
    chatContext: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function WidgetLibrary() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
        <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Widget Library</h2>
      </div>
      <div className="flex-1 overflow-auto p-3 space-y-2">
        {SAMPLE_WIDGETS.map((widget) => (
          <DraggablePreview key={widget.id} widget={widget}>
            <div className="text-xs p-2 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-900 overflow-hidden">
              <span className="font-semibold">{widget.type}</span>
              <pre className="mt-2 text-[10px] overflow-hidden whitespace-nowrap">
                {JSON.stringify(widget.config, null, 2)}
              </pre>
            </div>
          </DraggablePreview>
        ))}
      </div>
    </div>
  );
}
