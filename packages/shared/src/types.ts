export interface GridPosition {
  x: number
  y: number
  w: number
  h: number
}

export interface ChatKitNode {
  type: string
  children?: ChatKitNode[]
  [key: string]: unknown
}

export interface Widget {
  id: string
  type: string
  config: {
    prompt: string
    chatKitWidget?: ChatKitNode
    chatKitState?: Record<string, unknown>
    displayOptions?: Record<string, unknown>
  }
  gridPosition: GridPosition
  chatContext: ChatMessage[]
  createdAt: string
  updatedAt: string
}

export interface Tab {
  id: string
  name: string
  order: number
  widgets: Widget[]
}

export interface Dashboard {
  id: string
  name: string
  activeTabId: string
  tabs: Tab[]
  createdAt: string
  updatedAt: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  widget?: Record<string, unknown>
  timestamp: string
}

export interface ChatHistory {
  dashboardId: string
  messages: ChatMessage[]
}

export interface UserIdentity {
  name: string
  role: string
}

export interface AgentContext {
  dashboardId: string
  activeTabId: string
  userIdentity: UserIdentity | null
  widgets: Widget[]
}

export interface UndoAction {
  type: 'REMOVE_WIDGET'
  tabId: string
  widget: Widget
  timestamp: number
}

export const GRID_COLS = 12
export const DEFAULT_WIDGET_SIZE = { w: 4, h: 2 }
export const MIN_WIDGET_SIZE = { w: 2, h: 1 }
export const MAX_WIDGET_SIZE = { w: 12, h: 6 }
export const ROW_HEIGHT = 80
