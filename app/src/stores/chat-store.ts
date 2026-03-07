import { create } from 'zustand'
import type { ChatMessage } from '@/lib/types'

interface ChatStore {
  messages: ChatMessage[]
  isLoading: boolean

  addMessage: (message: ChatMessage) => void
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

  setLoading: (loading) => set({ isLoading: loading }),

  loadMessages: (messages) => set({ messages }),

  clearMessages: () => set({ messages: [] }),
}))
