import { Widget } from "@/lib/types"

export function WidgetContent({ widget }: { widget: Widget }) {
  if (!widget.config) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500 text-sm italic">
        Empty config
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-b-lg overflow-hidden">
      <div className="flex-1 p-4 overflow-auto text-sm text-zinc-800 dark:text-zinc-200">
        <p className="font-semibold mb-2">{widget.config.prompt}</p>
        {widget.config.chatKitWidget ? (
          <pre className="text-xs bg-zinc-50 dark:bg-zinc-800 p-2 rounded-md overflow-x-auto">
            {JSON.stringify(widget.config.chatKitWidget, null, 2)}
          </pre>
        ) : (
          <div className="text-zinc-500 italic mt-4">
            Model generated widget data here...
          </div>
        )}
      </div>
    </div>
  )
}
