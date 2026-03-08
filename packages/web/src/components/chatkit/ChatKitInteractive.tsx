"use client"

import React from "react"
import type { ChatKitComponentProps, ActionConfig } from "./types"

export function CKButton({ node, nodeKey, onAction }: ChatKitComponentProps) {
  const variant = node.variant as string
  const btnSize = node.size as string
  const btnClass = variant === "outline"
    ? "border border-zinc-300 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
    : (node.style as string) === "primary" || !variant
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "bg-zinc-200 text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-700 dark:text-zinc-200"
  const sizeClass = btnSize === "sm" ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm"

  return (
    <button
      key={nodeKey}
      type={node.submit ? "submit" : "button"}
      onClick={() => node.onClickAction && onAction?.(node.onClickAction as ActionConfig)}
      className={`rounded-md font-medium ${btnClass} ${sizeClass}`}
    >
      {node.label as string}
    </button>
  )
}

export function CKInput({ node, nodeKey }: ChatKitComponentProps) {
  return (
    <input
      key={nodeKey}
      name={node.name as string}
      placeholder={node.placeholder as string}
      defaultValue={node.defaultValue as string}
      className={`rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 ${node.pill ? "rounded-full" : ""}`}
    />
  )
}

export function CKSelect({ node, nodeKey }: ChatKitComponentProps) {
  const options = node.options as { label: string; value: string; disabled?: boolean }[] | undefined
  return (
    <select
      key={nodeKey}
      name={node.name as string}
      defaultValue={node.defaultValue as string}
      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
    >
      {options?.map(opt => (
        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

export function CKForm({ node, nodeKey, children, onAction }: ChatKitComponentProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const values = Object.fromEntries(formData.entries())
    if (node.onSubmitAction) {
      onAction?.({ ...(node.onSubmitAction as ActionConfig), payload: { ...((node.onSubmitAction as ActionConfig).payload || {}), ...values } })
    }
  }

  return (
    <form key={nodeKey} onSubmit={handleSubmit}>
      {children}
    </form>
  )
}
