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

export default function Home() {
  const { sidebarOpen } = useUIStore()
  const { loadDashboard } = useDashboardStore()
  const { loadMessages } = useChatStore()

  const tabs = useDashboardStore((s) => s.tabs)
  const activeTabId = useDashboardStore((s) => s.activeTabId)
  const messages = useChatStore((s) => s.messages)

  // Load persisted state on mount
  useEffect(() => {
    async function loadPersistedState() {
      try {
        const res = await fetch("/api/persistence")
        if (res.ok) {
          const data = await res.json()
          if (data.dashboard?.tabs) {
            loadDashboard(data.dashboard.tabs, data.dashboard.activeTabId)
          }
          if (data.chatHistory?.messages) {
            loadMessages(data.chatHistory.messages)
          }
        }
      } catch {
        // No persisted state, use defaults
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
