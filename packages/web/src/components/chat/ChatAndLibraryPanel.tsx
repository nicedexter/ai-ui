"use client"

import { useState, useEffect, useRef } from "react"
import { useUIStore } from "@/stores/ui-store"
import { useChatStore } from "@/stores/chat-store"
import { useDashboardStore } from "@/stores/dashboard-store"
import { DraggablePreview } from "./DraggablePreview"
import { WidgetPreview } from "@/components/chatkit/WidgetPreview"
import { MarkdownMessage } from "./MarkdownMessage"
import type { ChatMessage, Widget } from "@/lib/types"

export function ChatAndLibraryPanel() {
  const { sidebarWidth, setSidebarWidth, toggleSidebar } = useUIStore()
  const { tabs, activeTabId, updateLayout, addWidget, addNamedTab, setActiveTab } = useDashboardStore()
  const { messages, addMessage, upsertMessage, removeMessage, clearMessages, isLoading, setLoading } = useChatStore()
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeTab = tabs.find((t) => t.id === activeTabId)

  // Normalize API response: extract widget from content (object or JSON string)
  const normalizeResponse = (data: Record<string, unknown>) => {
    let content = data.content
    let widget = data.widget as Record<string, unknown> | undefined

    // Case 1: content is already an object (widget descriptor)
    if (content && typeof content === "object" && !Array.isArray(content)) {
      widget = content as Record<string, unknown>
      const prompt = (widget.config as Record<string, unknown>)?.prompt
      content = typeof prompt === "string" ? prompt : "Here's a widget you can drag onto your dashboard."
    }

    // Case 2: content is a string that contains a JSON widget
    if (typeof content === "string" && !widget) {
      const text = content as string

      // Try to extract from ```json or ``` blocks
      const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
      if (codeBlockMatch?.[1]) {
        try {
          const parsed = JSON.parse(codeBlockMatch[1]) as Record<string, unknown>
          if (parsed.type && parsed.config) {
            widget = parsed
            const textContent = text
              .replace(/```(?:json)?\s*[\s\S]*?\s*```/, "")
              .replace(/\n{3,}/g, "\n\n")
              .trim()
            content = textContent || (parsed.config as Record<string, unknown>)?.prompt as string || "Here's a widget you can drag onto your dashboard."
          }
        } catch {
          // not valid JSON, keep as-is
        }
      }

      // Try to find a balanced JSON object in the string (handles nested braces)
      if (!widget && typeof content === "string") {
        const str = content as string
        const start = str.indexOf("{")
        if (start !== -1) {
          let depth = 0
          let end = -1
          for (let i = start; i < str.length; i++) {
            if (str[i] === "{") depth++
            else if (str[i] === "}") {
              depth--
              if (depth === 0) { end = i; break }
            }
          }
          if (end > start) {
            try {
              const parsed = JSON.parse(str.slice(start, end + 1)) as Record<string, unknown>
              if (parsed.type && parsed.config) {
                widget = parsed
                const before = str.slice(0, start).trim()
                const after = str.slice(end + 1).trim()
                const textContent = [before, after].filter(Boolean).join("\n\n").trim()
                content = textContent || (parsed.config as Record<string, unknown>)?.prompt as string || "Here's a widget you can drag onto your dashboard."
              }
            } catch {
              // not valid JSON
            }
          }
        }
      }
    }

    return {
      role: (data.role as ChatMessage["role"]) ?? "assistant",
      content: (typeof content === "string" ? content : "") || "",
      widget,
    }
  }

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    const startX = e.clientX
    const startWidth = sidebarWidth
    const onMouseMove = (event: MouseEvent) => {
      setSidebarWidth(startWidth + (startX - event.clientX))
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
        headers: { "Content-Type": "application/json" },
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

      if (!res.ok) throw new Error(`Request failed with status ${res.status}`)

      const decoder = new TextDecoder()
      let accumulated = ""
      const streamId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-stream`
      const reader = res.body?.getReader()
      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          accumulated += decoder.decode(value, { stream: true })
          // Upsert with stable ID so chunks replace each other
          upsertMessage({
            id: streamId,
            role: "assistant",
            content: accumulated,
            timestamp: new Date().toISOString(),
          })
        }
        // Try to parse the full response as JSON (API envelope)
        let normalized: { role: ChatMessage["role"]; content: string; widget?: Record<string, unknown> } | null = null
        try {
          const finalData = JSON.parse(accumulated) as Record<string, unknown>
          normalized = normalizeResponse(finalData)
        } catch {
          // Not a JSON envelope — treat accumulated text as plain content and try to extract widget
          normalized = normalizeResponse({ role: "assistant", content: accumulated })
        }
        removeMessage(streamId)
        addMessage({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-assistant`,
          role: normalized.role,
          content: normalized.content || accumulated,
          timestamp: new Date().toISOString(),
          ...(normalized.widget ? { widget: normalized.widget } : {}),
        })
      } else {
        const data = (await res.json()) as Record<string, unknown> & {
          layout?: { i: string; x: number; y: number; w: number; h: number }[]
        }
        const normalized = normalizeResponse(data)
        const assistantMessage: ChatMessage = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-assistant`,
          role: normalized.role,
          content: normalized.content || "I couldn't generate a response. Please try again.",
          timestamp: new Date().toISOString(),
          ...(normalized.widget ? { widget: normalized.widget } : {}),
        }
        addMessage(assistantMessage)
        if (data.layout && Array.isArray(data.layout)) {
          updateLayout(activeTabId, data.layout)
        }
      }
    } catch {
      addMessage({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}-error`,
        role: "system",
        content: "There was an error contacting the agent. Please try again.",
        timestamp: new Date().toISOString(),
      })
    } finally {
      setLoading(false)
    }
  }

  // Fetch widget library and inject as chat messages with draggable previews
  const handleLibrary = async () => {
    if (isLoading) return
    addMessage({
      id: `${Date.now()}-user-lib`,
      role: "user",
      content: "Show me the widget library",
      timestamp: new Date().toISOString(),
    })
    setLoading(true)
    try {
      const res = await fetch("/api/widgets")
      if (!res.ok) throw new Error("Failed to fetch widgets")
      const widgets = (await res.json()) as {
        name: string
        category: string
        outputJsonPreview?: Record<string, unknown>
        initialPrompt?: string
      }[]

      const validWidgets = widgets.filter(w => w.outputJsonPreview?.type)
      if (validWidgets.length === 0) {
        addMessage({
          id: `${Date.now()}-lib-empty`,
          role: "assistant",
          content: "No widget templates found in the library. Ask me to create a custom one!",
          timestamp: new Date().toISOString(),
        })
        return
      }

      addMessage({
        id: `${Date.now()}-lib-intro`,
        role: "assistant",
        content: `Here are **${validWidgets.length} widgets** from the library. Drag any of them to your dashboard:`,
        timestamp: new Date().toISOString(),
      })

      for (const w of validWidgets) {
        addMessage({
          id: `${Date.now()}-lib-${w.name.replace(/\s+/g, "-")}`,
          role: "assistant",
          content: w.initialPrompt || `**${w.name}** (${w.category})`,
          timestamp: new Date().toISOString(),
          widget: {
            type: w.category,
            config: {
              prompt: w.initialPrompt || w.name,
              chatKitWidget: w.outputJsonPreview,
            },
          },
        })
      }
    } catch {
      addMessage({
        id: `${Date.now()}-lib-error`,
        role: "system",
        content: "Failed to load widget library. Please try again.",
        timestamp: new Date().toISOString(),
      })
    } finally {
      setLoading(false)
    }
  }

  // Launch AI Data Observatory — scan filesystem and auto-generate dashboard
  const handleObservatory = async () => {
    if (isLoading) return
    addMessage({
      id: `${Date.now()}-user-obs`,
      role: "user",
      content: "Set up an AI Data Observatory",
      timestamp: new Date().toISOString(),
    })
    setLoading(true)
    try {
      addMessage({
        id: `${Date.now()}-obs-scanning`,
        role: "assistant",
        content: "Scanning your data directory and analyzing contents... This may take a moment.",
        timestamp: new Date().toISOString(),
      })

      const res = await fetch("/api/observatory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: "Scan and analyze the data directory" }),
      })
      if (!res.ok) throw new Error(`Observatory request failed: ${res.status}`)

      const data = (await res.json()) as {
        success: boolean
        analysis?: { title: string; summary: string }
        widgets?: {
          type: string
          config: { prompt: string; chatKitWidget?: Record<string, unknown> }
          gridPosition: { x: number; y: number; w: number; h: number }
        }[]
        error?: string
      }

      if (!data.success) throw new Error(data.error || "Observatory failed")

      // Remove the scanning message
      removeMessage(`${Date.now()}-obs-scanning`)

      addMessage({
        id: `${Date.now()}-obs-summary`,
        role: "assistant",
        content: `**${data.analysis?.title || "AI Data Observatory"}**\n\n${data.analysis?.summary || "Analysis complete."}\n\nGenerated **${data.widgets?.length || 0} widgets** and placed them on your dashboard.`,
        timestamp: new Date().toISOString(),
      })

      // Add each widget to the grid
      if (data.widgets && data.widgets.length > 0) {
        for (const w of data.widgets) {
          const widgetId = `widget-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
          addWidget(activeTabId, {
            id: widgetId,
            type: w.type || "dynamic",
            config: (w.config as Widget["config"]) || { prompt: "Observatory widget" },
            gridPosition: w.gridPosition || { x: 0, y: 0, w: 6, h: 2 },
            chatContext: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          })
        }

        // Update layout with the positions from the agent
        const layoutItems = data.widgets.map((w, i) => ({
          i: `widget-${Date.now()}-${i}`,
          ...w.gridPosition,
        }))
        // Layout will auto-adjust via react-grid-layout
        void layoutItems
      }
    } catch (err) {
      addMessage({
        id: `${Date.now()}-obs-error`,
        role: "system",
        content: `Observatory error: ${err instanceof Error ? err.message : "Unknown error"}. Please try again.`,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setLoading(false)
    }
  }

  // Launch Onboarding — create a new tab with guided widgets
  const handleOnboarding = async () => {
    if (isLoading) return
    addMessage({
      id: `${Date.now()}-user-onboard`,
      role: "user",
      content: "I'm new here",
      timestamp: new Date().toISOString(),
    })
    setLoading(true)
    try {
      const totalWidgets = tabs.reduce((sum, t) => sum + t.widgets.length, 0)
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: useUIStore.getState().userIdentity,
          widgetCount: totalWidgets,
          tabCount: tabs.length,
        }),
      })
      if (!res.ok) throw new Error(`Onboarding request failed: ${res.status}`)

      const data = (await res.json()) as {
        success: boolean
        tabName: string
        widgets: {
          type: string
          config: { prompt: string; chatKitWidget?: Record<string, unknown> }
          gridPosition: { x: number; y: number; w: number; h: number }
        }[]
        error?: string
      }

      if (!data.success) throw new Error(data.error || "Onboarding failed")

      // Create a new tab and switch to it
      const newTabId = addNamedTab(data.tabName || "Onboarding")
      setActiveTab(newTabId)

      // Add widgets to the new tab
      for (const w of data.widgets) {
        addWidget(newTabId, {
          id: `widget-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: w.type || "dynamic",
          config: (w.config as Widget["config"]) || { prompt: "Onboarding widget" },
          gridPosition: w.gridPosition || { x: 0, y: 0, w: 6, h: 2 },
          chatContext: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
      }

      addMessage({
        id: `${Date.now()}-onboard-done`,
        role: "assistant",
        content: `Created your **${data.tabName}** page with **${data.widgets.length} widgets**. Take a look around!`,
        timestamp: new Date().toISOString(),
      })
    } catch (err) {
      addMessage({
        id: `${Date.now()}-onboard-error`,
        role: "system",
        content: `Onboarding error: ${err instanceof Error ? err.message : "Unknown error"}. Please try again.`,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setLoading(false)
    }
  }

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
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              Reset
            </button>
          )}
          <button
            onClick={toggleSidebar}
            className="rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            Close
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-2 overflow-auto p-3 text-sm">
        {messages.length === 0 && (
          <p className="pt-8 text-center text-xs text-zinc-400 dark:text-zinc-500">
            What would you like to do?
          </p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className="flex flex-col gap-2 max-w-[80%]">
              <div
                className={`rounded-lg px-3 py-2 text-xs ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : message.role === "assistant"
                      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                      : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"
                }`}
              >
                {message.role === "user" ? message.content : <MarkdownMessage content={message.content} />}
              </div>
              {message.widget && (
                <DraggablePreview widget={message.widget}>
                  <div className="text-xs p-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 overflow-hidden">
                    <WidgetPreview widget={message.widget} maxHeight={192} />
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
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions — always visible */}
      <div className="flex flex-wrap gap-1.5 border-t border-zinc-100 bg-zinc-50/50 px-3 py-2 dark:border-zinc-800/50 dark:bg-zinc-900/50">
        <button
          onClick={() => void handleLibrary()}
          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-blue-600 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
        >
          <span className="text-[10px] font-bold text-blue-500 dark:text-blue-400">+</span>
          Widget library
        </button>
        <button
          onClick={() => void handleObservatory()}
          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-blue-600 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
        >
          <span className="text-[10px] font-bold text-blue-500 dark:text-blue-400">~</span>
          Data Observatory
        </button>
        <button
          onClick={() => {
            setInput("Widget météo courante")
            setTimeout(() => {
              const form = document.querySelector<HTMLFormElement>("[data-chat-form]")
              form?.requestSubmit()
            }, 0)
          }}
          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-blue-600 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
        >
          <span className="text-[10px] font-bold text-blue-500 dark:text-blue-400">☀</span>
          Widget météo courante
        </button>
        <button
          onClick={() => void handleOnboarding()}
          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-blue-600 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
        >
          <span className="text-[10px] font-bold text-blue-500 dark:text-blue-400">?</span>
          I&apos;m new here
        </button>
      </div>

      {/* Input */}
      <form
        data-chat-form
        onSubmit={(e) => {
          e.preventDefault()
          void handleSend()
        }}
        className="border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            placeholder="Describe a widget, ask for a layout..."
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
