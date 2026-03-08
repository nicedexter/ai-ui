"use client"

import React from "react"
import type { ChatKitComponentProps } from "./types"

// ── Gallery ─────────────────────────────────────────────────────────────────

interface GalleryImage {
  src: string
  alt?: string
  caption?: string
}

export function CKGallery({ node, nodeKey }: ChatKitComponentProps) {
  const images = (node.images as GalleryImage[]) || []
  const columns = (node.columns as number) || 3

  if (images.length === 0) {
    return (
      <div key={nodeKey} className="rounded-lg border border-dashed border-zinc-300 p-4 text-center text-xs text-zinc-400 dark:border-zinc-600">
        No media files found
      </div>
    )
  }

  return (
    <div
      key={nodeKey}
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {images.map((img, i) => (
        <div key={i} className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
          <div className="aspect-square flex items-center justify-center overflow-hidden">
            {img.src.match(/\.(mp4|webm)$/i) ? (
              <div className="flex flex-col items-center gap-1 text-zinc-400">
                <span className="text-2xl">▶</span>
                <span className="text-[10px]">{img.alt || "Video"}</span>
              </div>
            ) : (
              <img
                src={img.src}
                alt={img.alt || ""}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                loading="lazy"
              />
            )}
          </div>
          {img.caption && (
            <div className="px-1.5 py-1 text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
              {img.caption}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Insights ────────────────────────────────────────────────────────────────

interface InsightItem {
  type: "anomaly" | "suggestion" | "info"
  title: string
  description: string
  action?: string
}

const INSIGHT_STYLES: Record<string, { icon: string; border: string; bg: string; text: string }> = {
  anomaly: {
    icon: "\u26A0\uFE0F",
    border: "border-amber-200 dark:border-amber-800",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    text: "text-amber-800 dark:text-amber-200",
  },
  suggestion: {
    icon: "\u{1F4A1}",
    border: "border-blue-200 dark:border-blue-800",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    text: "text-blue-800 dark:text-blue-200",
  },
  info: {
    icon: "\u2139\uFE0F",
    border: "border-zinc-200 dark:border-zinc-700",
    bg: "bg-zinc-50 dark:bg-zinc-800/50",
    text: "text-zinc-700 dark:text-zinc-300",
  },
}

export function CKInsights({ node, nodeKey }: ChatKitComponentProps) {
  const items = (node.items as InsightItem[]) || []

  if (items.length === 0) {
    return (
      <div key={nodeKey} className="text-xs text-zinc-400 italic">
        No insights available
      </div>
    )
  }

  return (
    <div key={nodeKey} className="flex flex-col gap-2">
      {items.map((item, i) => {
        const style = INSIGHT_STYLES[item.type] || INSIGHT_STYLES.info
        return (
          <div
            key={i}
            className={`rounded-lg border ${style.border} ${style.bg} p-2.5`}
          >
            <div className="flex items-start gap-2">
              <span className="text-sm flex-shrink-0 mt-0.5">{style.icon}</span>
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-semibold ${style.text}`}>
                  {item.title}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {item.description}
                </div>
                {item.action && (
                  <div className="mt-1.5">
                    <button className="text-[10px] font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                      {item.action} →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
