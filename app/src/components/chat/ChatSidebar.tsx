"use client"

import { useState } from "react"
import { useUIStore } from "@/stores/ui-store"
import { useChatStore } from "@/stores/chat-store"
import { useDashboardStore } from "@/stores/dashboard-store"
import type { ChatMessage } from "@/lib/types"
import { DraggablePreview } from "./DraggablePreview"

export function ChatSidebar({ embedded = false }: { embedded?: boolean }) {
  const { sidebarOpen, sidebarWidth, setSidebarWidth, toggleSidebar } = useUIStore()
  const { tabs, activeTabId, updateLayout } = useDashboardStore()
  const { messages, addMessage, isLoading, setLoading } = useChatStore()
  const [input, setInput] = useState("")

  if (!sidebarOpen) {
    return null
  }

  const activeTab = tabs.find((t) => t.id === activeTabId)

  const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    const startX = e.clientX
    const startWidth = sidebarWidth

    const onMouseMove = (event: MouseEvent) => {
      const deltaX = startX - event.clientX
      const nextWidth = startWidth + deltaX
      setSidebarWidth(nextWidth)
    }

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseup", onMouseUp)
    }

    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mouseup", onMouseUp)
  }

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || isLoading) return

    const userMessage: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-user`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    }

    addMessage(userMessage)
    setInput("")
    setLoading(true)

    try {
      const payloadMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }))
  
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: payloadMessages,
          context: activeTab
            ? {
                dashboardId: "default",
                activeTabId,
                userIdentity: useUIStore.getState().userIdentity,
                widgets: activeTab.widgets,
              }
            : undefined,
        }),
      })
  
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`)
      }
  
      // Streaming response handling
      const decoder = new TextDecoder()
      let accumulated = ""
      const reader = res.body?.getReader()
      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          accumulated += chunk
          // Update assistant message progressively
          const tempMessage: ChatMessage = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-assistant-stream`,
            role: "assistant",
            content: accumulated,
            timestamp: new Date().toISOString(),
          }
          // Replace last assistant message if exists, otherwise add
          addMessage(tempMessage)
        }
      // After streaming completes, attempt to parse accumulated JSON for final assistant message (including possible widget)
      try {
        const finalData = JSON.parse(accumulated) as Partial<ChatMessage>;
        const assistantMessage: ChatMessage = {
          id: `${Date.now()}-assistant`,
          role: (finalData.role as ChatMessage["role"]) ?? "assistant",
          content: finalData.content ?? "",
          timestamp: new Date().toISOString(),
          ...(finalData.widget ? { widget: finalData.widget } : {}),
        };
        addMessage(assistantMessage);
      } catch (e) {
        // If parsing fails, the streamed content has already been displayed via temporary messages.
      }
  } else {
        // Fallback to non‑streaming JSON response (including possible widget or layout)
        const data = (await res.json()) as Partial<ChatMessage> & { layout?: { i: string; x: number; y: number; w: number; h: number }[] }
        const assistantMessage: ChatMessage = {
          id: `${Date.now()}-assistant`,
          role: (data.role as ChatMessage["role"]) ?? "assistant",
          content: data.content ?? "I couldn't generate a response. Please try again.",
          timestamp: new Date().toISOString(),
          ...(data.widget ? { widget: data.widget } : {}),
        }
        addMessage(assistantMessage)
        // Apply layout if the Layout Agent returned one
        if (data.layout && Array.isArray(data.layout)) {
          updateLayout(activeTabId, data.layout)
        }
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `${Date.now()}-error`,
        role: "system",
        content: "There was an error contacting the agent. Please try again.",
        timestamp: new Date().toISOString(),
      }
      addMessage(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void handleSend()
  }

  // Embedded mode: render only the inner content without the outer aside wrapper.
  if (embedded) {
    return (
      <div className="flex flex-col h-full" style={{ width: sidebarWidth }}>
        {/* Resize handle is handled by parent, so omit here */}
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
          <div>
            <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Chat
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Describe widgets or ask the Layout Agent
            </p>
          </div>
          <button
            onClick={toggleSidebar}
            className="rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            Close
          </button>
        </div>
        {/* Messages */}
        <div className="flex-1 space-y-2 overflow-auto p-3 text-sm">
          {messages.length === 0 && (
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              Start by telling the agent what kind of widget or dashboard you want.
            </p>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className="flex flex-col gap-2 max-w-[80%]">
                <div
                  className={`rounded-lg px-3 py-2 text-xs ${message.role === "user"
                    ? "bg-blue-600 text-white"
                    : message.role === "assistant"
                      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                      : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"}`}
                >
                  {message.content}
                </div>
                {message.widget && (
                  <DraggablePreview widget={message.widget}>
                    <div className="text-xs p-2 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-900 overflow-hidden">
                      <span className="font-semibold">{((message.widget as { type?: string })?.type) ?? 'Widget Preview'}</span>
                      <pre className="mt-2 text-[10px] overflow-hidden text-ellipsis whitespace-nowrap">
                        {JSON.stringify(message.widget.config, null, 2)}
                      </pre>
                    </div>
                  </DraggablePreview>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              The agent is thinking...
            </p>
          )}
        </div>
        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={2}
              placeholder="Ex: Crée un widget qui montre les études actives par service…"
              className="flex-1 resize-none rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-sm text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition-colors disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    )
  }

  // Non‑embedded mode (original behavior)
  return (
    <aside
      className="fixed right-0 top-14 bottom-0 z-50 flex flex-col border-l border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
      style={{ width: sidebarWidth }}
    >
      {/* Resize handle */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 cursor-col-resize bg-transparent"
        onMouseDown={handleResizeMouseDown}
      />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
        <div>
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Chat
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Describe widgets or ask the Layout Agent
          </p>
        </div>
        <button
          onClick={toggleSidebar}
          className="rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          Close
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-2 overflow-auto p-3 text-sm">
        {messages.length === 0 && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            Start by telling the agent what kind of widget or dashboard you want.
          </p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className="flex flex-col gap-2 max-w-[80%]">
              <div
                className={`rounded-lg px-3 py-2 text-xs ${message.role === "user"
                  ? "bg-blue-600 text-white"
                  : message.role === "assistant"
                    ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                    : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"}`}
              >
                {message.content}
              </div>
              {message.widget && (
                <DraggablePreview widget={message.widget}>
                  <div className="text-xs p-2 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-900 overflow-hidden">
                    <span className="font-semibold">{((message.widget as { type?: string })?.type) ?? 'Widget Preview'}</span>
                    <pre className="mt-2 text-[10px] overflow-hidden text-ellipsis whitespace-nowrap">
                      {JSON.stringify(message.widget.config, null, 2)}
                    </pre>
                  </div>
                </DraggablePreview>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            The agent is thinking...
          </p>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            placeholder="Ex: Crée un widget qui montre les études actives par service…"
            className="flex-1 resize-none rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-sm text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition-colors disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            Send
          </button>
        </div>
      </form>
    </aside>
  )
}

