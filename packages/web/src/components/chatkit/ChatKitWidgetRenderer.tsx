"use client"

import React from "react"
import type { ChatKitNode } from "@/lib/types"
import type { ActionConfig } from "./types"
import { CKCard, CKCol, CKRow, CKBox } from "./ChatKitLayout"
import { CKTitle, CKText, CKCaption } from "./ChatKitTypography"
import { CKChart } from "./ChatKitChart"
import { CKBadge, CKIcon, CKDivider, CKSpacer, CKImage } from "./ChatKitVisual"
import { CKButton, CKInput, CKSelect, CKForm } from "./ChatKitInteractive"
import { CKGallery, CKInsights } from "./ChatKitData"

// ── Recursive renderer ──────────────────────────────────────────────────────────

function renderNode(node: ChatKitNode, onAction?: (a: ActionConfig) => void, index?: number): React.ReactNode {
  const key = (node.key as string | number) ?? (index != null ? `node-${index}` : "root")
  const children = node.children?.map((child, i) => renderNode(child, onAction, i))
  const props = { node, nodeKey: key, children, onAction }

  switch (node.type) {
    case "Card":    return <CKCard {...props} />
    case "Col":     return <CKCol {...props} />
    case "Row":     return <CKRow {...props} />
    case "Box":     return <CKBox {...props} />
    case "Title":   return <CKTitle {...props} />
    case "Text":    return <CKText {...props} />
    case "Caption": return <CKCaption {...props} />
    case "Chart":   return <CKChart node={node} nodeKey={key} />
    case "Badge":   return <CKBadge {...props} />
    case "Icon":    return <CKIcon {...props} />
    case "Divider": return <CKDivider {...props} />
    case "Spacer":  return <CKSpacer nodeKey={key} />
    case "Image":   return <CKImage {...props} />
    case "Button":  return <CKButton {...props} />
    case "Input":   return <CKInput {...props} />
    case "Select":  return <CKSelect {...props} />
    case "Form":    return <CKForm {...props} />
    case "Gallery": return <CKGallery {...props} />
    case "Insights": return <CKInsights {...props} />
    default:
      if (children && children.length > 0) {
        return <div key={key}>{children}</div>
      }
      return (
        <div key={key} className="rounded border border-dashed border-zinc-300 px-2 py-1 text-xs text-zinc-400 dark:border-zinc-600">
          [{node.type}]
        </div>
      )
  }
}

// ── Main export ────────────────────────────────────────────────────────────────

export function ChatKitWidgetRenderer({
  definition,
  onAction,
}: {
  definition: ChatKitNode
  onAction?: (action: ActionConfig) => void
}) {
  return (
    <div className="chatkit-widget text-sm">
      {renderNode(definition, onAction)}
    </div>
  )
}
