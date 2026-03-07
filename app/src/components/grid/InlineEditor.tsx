"use client"

import { useState } from "react"
import { useDashboardStore } from "@/stores/dashboard-store"
import { useUIStore } from "@/stores/ui-store"
import type { ChatMessage, Widget } from "@/lib/types"

export function InlineEditor({ widget }: { widget: Widget }) {
  const { updateWidget } = useDashboardStore()
  const { setInlineEdit } = useUIStore()
  const { activeTabId } = useDashboardStore()
  const [messages, setMessages] = useState<ChatMessage[]>(widget.chatContext || [])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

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
      const data = (await res.json()) as Partial<ChatMessage>
      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-assistant`,
        role: data.role ?? "assistant",
        content: data.content ?? "",
        timestamp: new Date().toISOString(),
        ...(data.widget ? { widget: data.widget } : {}),
      }
      const updatedMessages = [...newMessages, assistantMessage]
      setMessages(updatedMessages)
      const updates: Partial<Widget> = { chatContext: updatedMessages }
      if (assistantMessage.widget) {
        updates.config = { ...(widget.config as any), ...(assistantMessage.widget as any) }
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

  return (
    <div className="border-t border-zinc-200 p-2 dark:border-zinc-800">
      <div className="flex flex-col space-y-2 max-h-48 overflow-y-auto text-sm">
        {messages.map(m => (
          <div
            key={m.id}
            className={m.role === "user" ? "self-end bg-blue-600 text-white rounded px-2 py-1" : "self-start bg-gray-200 text-gray-900 rounded px-2 py-1"}
          >
            {m.content}
          </div>
        ))}
      </div>
      <form onSubmit={e => { e.preventDefault(); void handleSend() }} className="mt-2 flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 rounded border border-zinc-300 px-2 py-1 text-sm"
          placeholder="Edit widget..."
        />
        <button type="submit" disabled={!input.trim() || loading} className="rounded bg-blue-600 px-2 py-1 text-xs text-white disabled:opacity-50">
          Send
        </button>
        <button type="button" onClick={() => setInlineEdit(null)} className="rounded bg-gray-300 px-2 py-1 text-xs text-gray-800">
          Close
        </button>
      </form>
    </div>
  )
}
