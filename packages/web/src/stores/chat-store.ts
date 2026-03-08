import { create } from 'zustand'
import type { ChatMessage } from '@/lib/types'

interface ChatStore {
  messages: ChatMessage[]
  isLoading: boolean

  addMessage: (message: ChatMessage) => void
  upsertMessage: (message: ChatMessage) => void
  removeMessage: (id: string) => void
  setLoading: (loading: boolean) => void
  loadMessages: (messages: ChatMessage[]) => void
  clearMessages: () => void
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isLoading: false,

  addMessage: (message) => {
    const existing = get().messages;
    // If the new message contains a widget, replace any previous message with the same widget id
    if (message.widget) {
      const widget = message.widget as { id?: string };
      const widgetId = widget.id;
      const filtered = existing.filter(
        (m) => !(m.widget && ((m.widget as { id?: string }).id) === widgetId)
      );
      set({ messages: [...filtered, message] });
    } else {
      set({ messages: [...existing, message] });
    }
  },

  // Replace message with same ID, or append if not found
  upsertMessage: (message) => {
    const existing = get().messages;
    const idx = existing.findIndex((m) => m.id === message.id);
    if (idx >= 0) {
      const updated = [...existing];
      updated[idx] = message;
      set({ messages: updated });
    } else {
      set({ messages: [...existing, message] });
    }
  },

  removeMessage: (id) => {
    set({ messages: get().messages.filter((m) => m.id !== id) });
  },

  setLoading: (loading) => set({ isLoading: loading }),

  loadMessages: (messages) => set({ messages }),

  clearMessages: () => set({ messages: [] }),
}))
