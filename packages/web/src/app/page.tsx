"use client"

import { useEffect } from "react"
import { Header } from "@/components/header/Header"
import { DashboardGrid } from "@/components/grid/DashboardGrid"
import { ChatAndLibraryPanel } from "@/components/chat/ChatAndLibraryPanel"
import { UndoToast } from "@/components/grid/UndoToast"
import { UserIdentityModal } from "@/components/UserIdentityModal"
import { useUIStore } from "@/stores/ui-store"
import { useDashboardStore } from "@/stores/dashboard-store"
import { useChatStore } from "@/stores/chat-store"
import type { ChatMessage } from "@/lib/types"

export default function Home() {
  const { sidebarOpen } = useUIStore()
  const { loadDashboard } = useDashboardStore()
  const { loadMessages } = useChatStore()

  const tabs = useDashboardStore((s) => s.tabs)
  const activeTabId = useDashboardStore((s) => s.activeTabId)
  const messages = useChatStore((s) => s.messages)

  // Load persisted state on mount (retries if agent server isn't ready yet)
  useEffect(() => {
    async function loadPersistedState(retries = 3) {
      for (let attempt = 0; attempt < retries; attempt++) {
        try {
          const res = await fetch("/api/persistence")
          if (res.ok) {
            const data = await res.json()
            if (data.dashboard?.tabs) {
              loadDashboard(data.dashboard.tabs, data.dashboard.activeTabId)
            }
            if (data.chatHistory?.messages) {
              // Sanitize: ensure content is always a string (API may have persisted objects)
              const sanitized = (data.chatHistory.messages as ChatMessage[]).map(
                (m) => {
                  if (typeof m.content === "string") return m
                  const obj = m.content as unknown as Record<string, unknown>
                  const prompt = (obj?.config as Record<string, unknown>)?.prompt
                  return {
                    ...m,
                    content: typeof prompt === "string" ? prompt : "Widget",
                    widget: m.widget ?? obj,
                  }
                }
              )
              loadMessages(sanitized)
            }
            return
          }
        } catch {
          // Agent server may not be ready yet — wait and retry
          if (attempt < retries - 1) await new Promise(r => setTimeout(r, 1500))
        }
      }
    }
    loadPersistedState()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Auto-save on state changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("/api/persistence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dashboard: { tabs, activeTabId },
          chatHistory: { messages },
        }),
      }).catch(() => {})
    }, 1000)
    return () => clearTimeout(timer)
  }, [tabs, activeTabId, messages])

  return (
    <div className="flex h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="flex-1 overflow-auto">
        <DashboardGrid />
      </main>
      {sidebarOpen && <ChatAndLibraryPanel />}
      <UndoToast />
      <UserIdentityModal />
    </div>
  )
}
