"use client"

import React from "react"
import type { ChatKitComponentProps } from "./types"

export function CKCard({ node, nodeKey, children, onAction }: ChatKitComponentProps) {
  const size = node.size as string
  const maxW = size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-2xl" : "max-w-lg"
  const confirm = node.confirm as { label?: string; action?: { type: string; payload?: Record<string, unknown> } } | undefined
  const cancel = node.cancel as { label?: string; action?: { type: string; payload?: Record<string, unknown> } } | undefined

  return (
    <div key={nodeKey} className={`${maxW} w-full rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900`}>
      {children}
      {(confirm || cancel) && (
        <div className="mt-3 flex gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          {cancel && (
            <button
              onClick={() => cancel.action && onAction?.(cancel.action)}
              className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              {cancel.label || "Cancel"}
            </button>
          )}
          {confirm && (
            <button
              onClick={() => confirm.action && onAction?.(confirm.action)}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              {confirm.label || "Confirm"}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export function CKCol({ node, nodeKey, children }: ChatKitComponentProps) {
  return (
    <div key={nodeKey} className="flex flex-col" style={{ gap: ((node.gap as number) ?? 2) * 4 }}>
      {children}
    </div>
  )
}

export function CKRow({ node, nodeKey, children }: ChatKitComponentProps) {
  return (
    <div
      key={nodeKey}
      className={`flex items-${(node.align as string) || "center"} flex-wrap`}
      style={{ gap: ((node.gap as number) ?? 2) * 4 }}
    >
      {children}
    </div>
  )
}

export function CKBox({ node, nodeKey, children }: ChatKitComponentProps) {
  const bg = node.background as string
  const bgClass = bg === "surface-elevated-secondary" ? "bg-zinc-100 dark:bg-zinc-800"
    : bg?.includes("blue") ? "bg-blue-500"
    : bg ? `bg-${bg}` : ""
  const radius = node.radius as string
  const radiusClass = radius === "sm" ? "rounded" : radius === "lg" ? "rounded-xl" : radius ? "rounded-md" : ""
  const style: React.CSSProperties = {
    ...(node.size ? { width: node.size as number, height: node.size as number } : {}),
    ...(node.padding ? { padding: (node.padding as number) * 4 } : {}),
  }
  const alignClass = node.align === "center" ? "items-center" : ""
  const justifyClass = node.justify === "center" ? "justify-center" : ""

  return (
    <div key={nodeKey} className={`flex ${bgClass} ${radiusClass} ${alignClass} ${justifyClass}`} style={style}>
      {children}
    </div>
  )
}
