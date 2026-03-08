"use client"

import React from "react"
import type { ChatKitComponentProps } from "./types"
import { BADGE_COLORS, ICON_MAP } from "./types"

export function CKBadge({ node, nodeKey }: ChatKitComponentProps) {
  return (
    <span key={nodeKey} className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${BADGE_COLORS[(node.color as string) || "secondary"] || BADGE_COLORS.secondary}`}>
      {node.label as string}
    </span>
  )
}

export function CKIcon({ node, nodeKey }: ChatKitComponentProps) {
  return (
    <span key={nodeKey} className={`text-sm ${(node.color as string) === "white" ? "text-white" : (node.color as string) === "secondary" ? "text-zinc-400" : "text-zinc-600 dark:text-zinc-400"}`}>
      {ICON_MAP[(node.name as string)] || "\u25CF"}
    </span>
  )
}

export function CKDivider({ node, nodeKey }: ChatKitComponentProps) {
  return <hr key={nodeKey} className={`border-zinc-200 dark:border-zinc-700 ${node.flush ? "-mx-4" : ""}`} />
}

export function CKSpacer({ nodeKey }: { nodeKey: string | number }) {
  return <div key={nodeKey} className="flex-1" />
}

export function CKImage({ node, nodeKey }: ChatKitComponentProps) {
  return (
    <img
      key={nodeKey}
      src={node.src as string}
      alt={(node.alt as string) || ""}
      className="max-w-full rounded-md"
      style={node.width ? { width: node.width as number } : undefined}
    />
  )
}
