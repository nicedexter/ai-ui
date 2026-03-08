"use client"

import React from "react"
import type { ChatKitComponentProps } from "./types"

export function CKTitle({ node, nodeKey }: ChatKitComponentProps) {
  const sizeClass = (node.size as string) === "sm" ? "text-sm" : (node.size as string) === "lg" ? "text-xl" : "text-base"
  return (
    <h3 key={nodeKey} className={`font-semibold text-zinc-900 dark:text-zinc-100 ${sizeClass}`}>
      {node.value as string}
    </h3>
  )
}

export function CKText({ node, nodeKey }: ChatKitComponentProps) {
  const color = node.color as string
  const colorClass = color === "secondary" ? "text-zinc-500 dark:text-zinc-400"
    : color === "tertiary" ? "text-zinc-400 dark:text-zinc-500"
    : color === "emphasis" ? "text-blue-600 dark:text-blue-400"
    : "text-zinc-800 dark:text-zinc-200"
  const sizeClass = (node.size as string) === "xs" ? "text-xs" : "text-sm"
  const weightClass = (node.weight as string) === "semibold" ? "font-semibold" : (node.weight as string) === "bold" ? "font-bold" : ""
  const maxLines = node.maxLines as number | undefined
  const style: React.CSSProperties = {
    ...(node.width ? { width: node.width as number } : {}),
    ...(node.textAlign ? { textAlign: node.textAlign as React.CSSProperties["textAlign"] } : {}),
    ...(maxLines ? { display: "-webkit-box", WebkitLineClamp: maxLines, WebkitBoxOrient: "vertical" as const, overflow: "hidden" } : {}),
  }

  return (
    <span key={nodeKey} className={`${sizeClass} ${colorClass} ${weightClass}`} style={style}>
      {node.value as string}
    </span>
  )
}

export function CKCaption({ node, nodeKey }: ChatKitComponentProps) {
  return (
    <span key={nodeKey} className={`text-xs ${(node.color as string) === "secondary" ? "text-zinc-400 dark:text-zinc-500" : "text-zinc-500 dark:text-zinc-400"}`}>
      {node.value as string}
    </span>
  )
}
