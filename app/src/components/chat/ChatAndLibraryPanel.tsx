"use client"

import { useState } from "react"
import { useUIStore } from "@/stores/ui-store"
import { ChatSidebar } from "./ChatSidebar"
import { WidgetLibrary } from "./WidgetLibrary"

// Simple tabbed panel that switches between the chat sidebar and the widget library.
// It occupies the same space as the original chat sidebar and respects the sidebar width.
export function ChatAndLibraryPanel() {
  const { sidebarWidth, setSidebarWidth, toggleSidebar } = useUIStore()
  const [activeTab, setActiveTab] = useState<'chat' | 'library'>('chat')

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
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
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

      {/* Tab header */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800">
        <button
          className={`flex-1 py-2 ${activeTab === 'chat' ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          Chat
        </button>
        <button
          className={`flex-1 py-2 ${activeTab === 'library' ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`}
          onClick={() => setActiveTab('library')}
        >
          Library
        </button>
        <button
          onClick={toggleSidebar}
          className="px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          Close
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'chat' ? <ChatSidebar embedded /> : <WidgetLibrary />}
      </div>
    </aside>
  )
}
