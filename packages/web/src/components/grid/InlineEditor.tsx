"use client"

import { useState, useRef, useEffect } from "react"
import { useDashboardStore } from "@/stores/dashboard-store"
import { useUIStore } from "@/stores/ui-store"
import { WidgetPreview } from "@/components/chatkit/WidgetPreview"
import { MarkdownMessage } from "@/components/chat/MarkdownMessage"
import type { ChatMessage, Widget } from "@/lib/types"

export function InlineEditor({ widget }: { widget: Widget }) {
  const { updateWidget } = useDashboardStore()
  const { setInlineEdit } = useUIStore()
  const { activeTabId } = useDashboardStore()
  const [messages, setMessages] = useState<ChatMessage[]>(widget.chatContext || [])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return
    const userMessage: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-user`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput("")
    setLoading(true)
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          context: { widget },
        }),
      })
      if (!res.ok) throw new Error(`Request failed ${res.status}`)
      const data = (await res.json()) as Record<string, unknown>
      let content = data.content
      let widgetData = data.widget as Record<string, unknown> | undefined

      // If content is an object (widget descriptor), extract it
      if (content && typeof content === "object" && !Array.isArray(content)) {
        widgetData = content as Record<string, unknown>
        const prompt = (widgetData.config as Record<string, unknown>)?.prompt
        content = typeof prompt === "string" ? prompt : "Widget updated."
      }

      // If content is a string containing JSON, try to extract widget
      if (typeof content === "string" && !widgetData) {
        // Try ```json blocks
        const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
        if (jsonMatch?.[1]) {
          try {
            const parsed = JSON.parse(jsonMatch[1]) as Record<string, unknown>
            if (parsed.type && parsed.config) {
              widgetData = parsed
              content = content.replace(/```(?:json)?\s*[\s\S]*?\s*```/, "").trim() || "Widget updated."
            }
          } catch { /* not valid JSON */ }
        }

        // Try balanced brace extraction
        if (!widgetData && typeof content === "string") {
          const start = content.indexOf("{")
          if (start !== -1) {
            let depth = 0, end = -1
            for (let i = start; i < content.length; i++) {
              if (content[i] === "{") depth++
              else if (content[i] === "}") { depth--; if (depth === 0) { end = i; break } }
            }
            if (end > start) {
              try {
                const parsed = JSON.parse(content.slice(start, end + 1)) as Record<string, unknown>
                if (parsed.type && parsed.config) {
                  widgetData = parsed
                  const before = content.slice(0, start).trim()
                  const after = content.slice(end + 1).trim()
                  content = [before, after].filter(Boolean).join("\n\n").trim() || "Widget updated."
                }
              } catch { /* not valid JSON */ }
            }
          }
        }
      }

      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-assistant`,
        role: (data.role as ChatMessage["role"]) ?? "assistant",
        content: (typeof content === "string" ? content : "") || "Widget updated.",
        timestamp: new Date().toISOString(),
        ...(widgetData ? { widget: widgetData } : {}),
      }
      const updatedMessages = [...newMessages, assistantMessage]
      setMessages(updatedMessages)
      const updates: Partial<Widget> = { chatContext: updatedMessages }
      if (assistantMessage.widget) {
        updates.config = { ...widget.config, ...(assistantMessage.widget as Partial<Widget["config"]>) }
      }
      if (activeTabId) {
        updateWidget(activeTabId, widget.id, updates)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  // Find the latest widget preview from messages (for live preview)
  const latestWidget = [...messages].reverse().find(m => m.widget)?.widget

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 flex flex-col max-h-72">
      {/* Live preview of latest widget state */}
      {latestWidget && (
        <div className="border-b border-zinc-100 dark:border-zinc-800 p-2 bg-zinc-50/50 dark:bg-zinc-800/30">
          <div className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 mb-1 uppercase tracking-wide">Preview</div>
          <div className="max-h-32 overflow-hidden rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2">
            <WidgetPreview widget={latestWidget} maxHeight={120} />
          </div>
        </div>
      )}

      {/* Chat messages */}
      <div className="flex-1 flex flex-col space-y-1.5 overflow-y-auto p-2 text-xs">
        {messages.map(m => (
          <div
            key={m.id}
            className={m.role === "user"
              ? "self-end bg-blue-600 text-white rounded-lg px-2.5 py-1.5 max-w-[85%]"
              : "self-start bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 rounded-lg px-2.5 py-1.5 max-w-[85%]"
            }
          >
            {m.role === "user"
              ? (typeof m.content === "string" ? m.content : "Widget updated.")
              : <MarkdownMessage content={typeof m.content === "string" ? m.content : "Widget updated."} />
            }
          </div>
        ))}
        {loading && (
          <div className="self-start text-zinc-400 dark:text-zinc-500 text-[10px] italic px-2">
            Thinking...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={e => { e.preventDefault(); void handleSend() }} className="flex gap-1.5 border-t border-zinc-100 dark:border-zinc-800 p-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
          placeholder="Refine this widget..."
        />
        <button type="submit" disabled={!input.trim() || loading} className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white disabled:opacity-50">
          Send
        </button>
        <button type="button" onClick={() => setInlineEdit(null)} className="rounded-md border border-zinc-200 px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800">
          Close
        </button>
      </form>
    </div>
  )
}
