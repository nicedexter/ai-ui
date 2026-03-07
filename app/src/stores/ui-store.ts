import { create } from 'zustand'
import type { UserIdentity } from '@/lib/types'

interface UIStore {
  editMode: boolean
  sidebarOpen: boolean
  sidebarWidth: number
  inlineEditWidgetId: string | null
  undoMessage: string | null
  undoAction: (() => void) | null
  userIdentity: UserIdentity | null

  toggleEditMode: () => void
  toggleSidebar: () => void
  setSidebarWidth: (width: number) => void
  setInlineEdit: (widgetId: string | null) => void
  showUndo: (message: string, action: () => void) => void
  clearUndo: () => void
  setUserIdentity: (identity: UserIdentity) => void
}

export const useUIStore = create<UIStore>((set, get) => ({
  editMode: false,
  sidebarOpen: false,
  sidebarWidth: 400,
  inlineEditWidgetId: null,
  undoMessage: null,
  undoAction: null,
  userIdentity: null,

  toggleEditMode: () => {
    const { editMode } = get()
    const newEditMode = !editMode
    set({
      editMode: newEditMode,
      // sidebarOpen no longer toggled here
      inlineEditWidgetId: newEditMode ? get().inlineEditWidgetId : null,
    })
  },

  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),

  setSidebarWidth: (width) => set({ sidebarWidth: Math.max(300, Math.min(600, width)) }),

  setInlineEdit: (widgetId) => set({ inlineEditWidgetId: widgetId }),

  showUndo: (message, action) => set({ undoMessage: message, undoAction: action }),
  clearUndo: () => set({ undoMessage: null, undoAction: null }),
  setUserIdentity: (identity) => set({ userIdentity: identity }),
}))
