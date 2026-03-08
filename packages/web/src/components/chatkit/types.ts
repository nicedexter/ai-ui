import type { ChatKitNode } from "@/lib/types"

export interface ActionConfig {
  type: string
  payload?: Record<string, unknown>
}

export interface ChatKitComponentProps {
  node: ChatKitNode
  nodeKey: string | number
  children?: React.ReactNode
  onAction?: (a: ActionConfig) => void
}

export const BADGE_COLORS: Record<string, string> = {
  secondary: "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300",
  success: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  danger: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  info: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  discovery: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
}

export const CHART_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]

export const ICON_MAP: Record<string, string> = {
  document: "\u{1F4C4}",
  sparkle: "\u2728",
  folder: "\u{1F4C1}",
  chart: "\u{1F4CA}",
  user: "\u{1F464}",
  settings: "\u2699\uFE0F",
  search: "\u{1F50D}",
  star: "\u2B50",
  heart: "\u2764\uFE0F",
  check: "\u2713",
  close: "\u2715",
  arrow: "\u2192",
  info: "\u2139\uFE0F",
  warning: "\u26A0\uFE0F",
  error: "\u274C",
}
