import { create } from 'zustand'
import type { Tab, Widget, UndoAction } from '@/lib/types'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function defaultTab(): Tab {
  return {
    id: generateId(),
    name: 'Dashboard',
    order: 0,
    widgets: [],
  }
}

interface DashboardStore {
  tabs: Tab[]
  activeTabId: string
  undoStack: UndoAction[]

  // Tab operations
  addTab: () => void
  addNamedTab: (name: string) => string
  removeTab: (tabId: string) => void
  renameTab: (tabId: string, name: string) => void
  reorderTabs: (fromIndex: number, toIndex: number) => void
  setActiveTab: (tabId: string) => void

  // Widget operations
  addWidget: (tabId: string, widget: Widget) => void
  removeWidget: (tabId: string, widgetId: string) => void
  updateWidget: (tabId: string, widgetId: string, updates: Partial<Widget>) => void
  duplicateWidget: (tabId: string, widgetId: string) => void
  moveWidgetToTab: (fromTabId: string, widgetId: string, toTabId: string) => void
  updateLayout: (tabId: string, layout: { i: string; x: number; y: number; w: number; h: number }[]) => void

  // Undo
  undo: () => void

  // Bulk
  loadDashboard: (tabs: Tab[], activeTabId: string) => void
}

export const useDashboardStore = create<DashboardStore>((set, get) => {
  const initialTab = defaultTab()

  return {
    tabs: [initialTab],
    activeTabId: initialTab.id,
    undoStack: [],

    addTab: () => {
      const { tabs } = get()
      const newTab: Tab = {
        id: generateId(),
        name: `Page ${tabs.length + 1}`,
        order: tabs.length,
        widgets: [],
      }
      set({ tabs: [...tabs, newTab] })
    },

    addNamedTab: (name: string) => {
      const { tabs } = get()
      const newTab: Tab = {
        id: generateId(),
        name,
        order: tabs.length,
        widgets: [],
      }
      set({ tabs: [...tabs, newTab] })
      return newTab.id
    },

    removeTab: (tabId) => {
      const { tabs, activeTabId } = get()
      if (tabs.length <= 1) return
      const filtered = tabs.filter((t) => t.id !== tabId)
      const newActiveId = activeTabId === tabId ? filtered[0].id : activeTabId
      set({ tabs: filtered, activeTabId: newActiveId })
    },

    renameTab: (tabId, name) => {
      set({
        tabs: get().tabs.map((t) => (t.id === tabId ? { ...t, name } : t)),
      })
    },

    reorderTabs: (fromIndex, toIndex) => {
      const tabs = [...get().tabs]
      const [moved] = tabs.splice(fromIndex, 1)
      tabs.splice(toIndex, 0, moved)
      set({ tabs: tabs.map((t, i) => ({ ...t, order: i })) })
    },

    setActiveTab: (tabId) => set({ activeTabId: tabId }),

    addWidget: (tabId, widget) => {
      set({
        tabs: get().tabs.map((t) =>
          t.id === tabId ? { ...t, widgets: [...t.widgets, widget] } : t
        ),
      })
    },

    removeWidget: (tabId, widgetId) => {
      const tab = get().tabs.find((t) => t.id === tabId)
      const widget = tab?.widgets.find((w) => w.id === widgetId)
      if (!widget) return

      set({
        tabs: get().tabs.map((t) =>
          t.id === tabId
            ? { ...t, widgets: t.widgets.filter((w) => w.id !== widgetId) }
            : t
        ),
        undoStack: [
          ...get().undoStack,
          { type: 'REMOVE_WIDGET', tabId, widget, timestamp: Date.now() },
        ],
      })
    },

    updateWidget: (tabId, widgetId, updates) => {
      set({
        tabs: get().tabs.map((t) =>
          t.id === tabId
            ? {
                ...t,
                widgets: t.widgets.map((w) =>
                  w.id === widgetId ? { ...w, ...updates, updatedAt: new Date().toISOString() } : w
                ),
              }
            : t
        ),
      })
    },

    duplicateWidget: (tabId, widgetId) => {
      const tab = get().tabs.find((t) => t.id === tabId)
      const widget = tab?.widgets.find((w) => w.id === widgetId)
      if (!widget) return

      const duplicate: Widget = {
        ...structuredClone(widget),
        id: generateId(),
        gridPosition: {
          ...widget.gridPosition,
          y: widget.gridPosition.y + widget.gridPosition.h,
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      set({
        tabs: get().tabs.map((t) =>
          t.id === tabId ? { ...t, widgets: [...t.widgets, duplicate] } : t
        ),
      })
    },

    moveWidgetToTab: (fromTabId, widgetId, toTabId) => {
      if (fromTabId === toTabId) return
      const fromTab = get().tabs.find((t) => t.id === fromTabId)
      const widget = fromTab?.widgets.find((w) => w.id === widgetId)
      if (!widget) return

      const movedWidget = {
        ...widget,
        gridPosition: { ...widget.gridPosition, x: 0, y: 0 },
      }

      set({
        tabs: get().tabs.map((t) => {
          if (t.id === fromTabId) return { ...t, widgets: t.widgets.filter((w) => w.id !== widgetId) }
          if (t.id === toTabId) return { ...t, widgets: [...t.widgets, movedWidget] }
          return t
        }),
      })
    },

    updateLayout: (tabId, layout) => {
      set({
        tabs: get().tabs.map((t) =>
          t.id === tabId
            ? {
                ...t,
                widgets: t.widgets.map((w) => {
                  const item = layout.find((l) => l.i === w.id)
                  if (!item) return w
                  return {
                    ...w,
                    gridPosition: { x: item.x, y: item.y, w: item.w, h: item.h },
                  }
                }),
              }
            : t
        ),
      })
    },

    undo: () => {
      const { undoStack } = get()
      if (undoStack.length === 0) return
      const action = undoStack[undoStack.length - 1]
      if (action.type === 'REMOVE_WIDGET') {
        set({
          tabs: get().tabs.map((t) =>
            t.id === action.tabId
              ? { ...t, widgets: [...t.widgets, action.widget] }
              : t
          ),
          undoStack: undoStack.slice(0, -1),
        })
      }
    },

    loadDashboard: (tabs, activeTabId) => set({ tabs, activeTabId }),
  }
})
