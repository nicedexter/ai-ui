/**
 * Deterministic widget builders for the AI Data Observatory.
 * Converts analysis data into ChatKit widget trees — no LLM needed.
 */

interface ObservatoryWidget {
  type: string
  config: {
    prompt: string
    chatKitWidget: Record<string, unknown>
  }
  gridPosition: { x: number; y: number; w: number; h: number }
}

// Badge colors for file types
const TYPE_COLORS = ["info", "success", "warning", "discovery", "danger", "secondary"] as const

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

// ── Widget builders ─────────────────────────────────────────────────────────

function buildMetricsCard(analysis: Record<string, unknown>): ObservatoryWidget {
  const metrics = (analysis.metrics as Record<string, string>) ?? {}
  const metricItems = [
    { label: "Total Files", value: metrics.totalFiles || "0" },
    { label: "Total Storage", value: metrics.totalStorage || "0 B" },
    { label: "Folders", value: metrics.totalFolders || "0" },
    { label: "Growth (30d)", value: metrics.growth30d || "N/A" },
  ]

  return {
    type: "metrics",
    config: {
      prompt: "System Overview",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "chart" },
              { type: "Title", value: (analysis.title as string) || "AI Data Observatory", size: "sm" },
            ],
          },
          {
            type: "Row", gap: 4, align: "stretch", children: metricItems.map(m => ({
              type: "Col", gap: 0, children: [
                { type: "Caption", value: m.label },
                { type: "Text", value: m.value, weight: "bold" },
              ],
            })),
          },
          { type: "Divider" },
          { type: "Text", value: (analysis.summary as string) || "", size: "xs", color: "secondary" },
        ],
      },
    },
    gridPosition: { x: 0, y: 0, w: 6, h: 2 },
  }
}

function buildStorageEvolution(analysis: Record<string, unknown>): ObservatoryWidget {
  const evolution = (analysis.storageEvolution as { month: string; tb?: number; sizeBytes?: number; files?: number }[]) ?? []

  const chartData = evolution.map(e => ({
    month: e.month,
    value: e.tb ?? (e.sizeBytes ? Math.round(e.sizeBytes / (1024 * 1024) * 100) / 100 : 0),
  }))

  return {
    type: "chart",
    config: {
      prompt: "Storage Evolution",
      chatKitWidget: {
        type: "Card",
        children: [
          { type: "Row", gap: 2, children: [
            { type: "Icon", name: "chart" },
            { type: "Title", value: "Storage Evolution", size: "sm" },
          ]},
          ...(chartData.length > 0 ? [{
            type: "Chart",
            data: chartData,
            series: [{ type: "line", dataKey: "value", label: "Storage", color: "#3b82f6" }],
            xAxis: { dataKey: "month" },
            height: 120,
          }] : [
            { type: "Text", value: "No historical data available", size: "xs", color: "secondary" },
          ]),
        ],
      },
    },
    gridPosition: { x: 6, y: 0, w: 6, h: 2 },
  }
}

function buildDataComposition(analysis: Record<string, unknown>): ObservatoryWidget {
  const composition = (analysis.dataComposition as { type: string; sizeGB?: number; percentage?: number }[]) ?? []

  const chartData = composition.slice(0, 8).map(c => ({
    name: c.type,
    size: c.sizeGB ?? c.percentage ?? 0,
  }))

  return {
    type: "chart",
    config: {
      prompt: "Data Composition",
      chatKitWidget: {
        type: "Card",
        children: [
          { type: "Row", gap: 2, children: [
            { type: "Icon", name: "folder" },
            { type: "Title", value: "Data Composition", size: "sm" },
          ]},
          ...(chartData.length > 0 ? [{
            type: "Chart",
            data: chartData,
            series: [{ type: "pie", dataKey: "size" }],
            xAxis: { dataKey: "name" },
            height: 140,
          }] : [
            { type: "Text", value: "No composition data", size: "xs", color: "secondary" },
          ]),
        ],
      },
    },
    gridPosition: { x: 0, y: 2, w: 4, h: 2 },
  }
}

function buildLargestDomains(analysis: Record<string, unknown>): ObservatoryWidget {
  const domains = (analysis.largestDomains as { domain: string; sizeGB: number }[]) ?? []

  const chartData = domains.slice(0, 8).map(d => ({
    name: d.domain,
    size: d.sizeGB,
  }))

  return {
    type: "chart",
    config: {
      prompt: "Largest Data Domains",
      chatKitWidget: {
        type: "Card",
        children: [
          { type: "Row", gap: 2, children: [
            { type: "Icon", name: "folder" },
            { type: "Title", value: "Largest Data Domains", size: "sm" },
          ]},
          ...(chartData.length > 0 ? [{
            type: "Chart",
            data: chartData,
            series: [{ type: "bar", dataKey: "size", color: "#10b981" }],
            xAxis: { dataKey: "name" },
            height: 140,
          }] : [
            { type: "Text", value: "No domain data", size: "xs", color: "secondary" },
          ]),
        ],
      },
    },
    gridPosition: { x: 4, y: 2, w: 4, h: 2 },
  }
}

function buildTopProducers(analysis: Record<string, unknown>): ObservatoryWidget {
  const producers = (analysis.topProducers as { user: string; files?: number; storage: string }[]) ?? []

  const children: Record<string, unknown>[] = [
    { type: "Row", gap: 2, children: [
      { type: "Icon", name: "user" },
      { type: "Title", value: "Top Data Producers", size: "sm" },
    ]},
  ]

  if (producers.length > 0) {
    for (const p of producers.slice(0, 6)) {
      children.push({
        type: "Row", gap: 2, children: [
          { type: "Text", value: p.user, size: "sm", weight: "semibold" },
          { type: "Spacer" },
          { type: "Badge", label: p.storage, color: "info" },
          ...(p.files ? [{ type: "Caption", value: `${p.files} files` }] : []),
        ],
      })
    }
  } else {
    children.push({ type: "Text", value: "No producer data available", size: "xs", color: "secondary" })
  }

  return {
    type: "list",
    config: {
      prompt: "Top Data Producers",
      chatKitWidget: { type: "Card", children },
    },
    gridPosition: { x: 8, y: 2, w: 4, h: 2 },
  }
}

function buildRecentEvents(analysis: Record<string, unknown>): ObservatoryWidget {
  const events = (analysis.recentEvents as { event: string; path: string; date: string; size?: string | number }[]) ?? []

  const children: Record<string, unknown>[] = [
    { type: "Row", gap: 2, children: [
      { type: "Icon", name: "document" },
      { type: "Title", value: "Recent Data Events", size: "sm" },
    ]},
  ]

  if (events.length > 0) {
    for (const e of events.slice(0, 8)) {
      const sizeStr = typeof e.size === "number" ? formatBytes(e.size) : (e.size || "")
      children.push({
        type: "Row", gap: 2, children: [
          { type: "Text", value: e.event || "Modified", size: "xs" },
          { type: "Text", value: e.path, size: "xs", color: "emphasis", maxLines: 1 },
          { type: "Spacer" },
          ...(sizeStr ? [{ type: "Caption", value: sizeStr }] : []),
          { type: "Caption", value: e.date || "" },
        ],
      })
    }
  } else {
    children.push({ type: "Text", value: "No recent events", size: "xs", color: "secondary" })
  }

  return {
    type: "list",
    config: {
      prompt: "Recent Data Events",
      chatKitWidget: { type: "Card", children },
    },
    gridPosition: { x: 0, y: 4, w: 6, h: 2 },
  }
}

function buildInsightsCard(analysis: Record<string, unknown>): ObservatoryWidget {
  const insights = (analysis.insights as { type: string; title: string; description: string; action?: string }[]) ?? []

  const items = insights.length > 0
    ? insights.slice(0, 5)
    : [{ type: "info", title: "Analysis complete", description: "No anomalies or suggestions detected.", action: "Explore data" }]

  return {
    type: "insights",
    config: {
      prompt: "AI Insights",
      chatKitWidget: {
        type: "Card",
        children: [
          { type: "Row", gap: 2, children: [
            { type: "Icon", name: "sparkle" },
            { type: "Title", value: "AI Insights", size: "sm" },
          ]},
          { type: "Insights", items },
        ],
      },
    },
    gridPosition: { x: 6, y: 4, w: 6, h: 2 },
  }
}

function buildDatasetsCard(analysis: Record<string, unknown>): ObservatoryWidget {
  const datasets = (analysis.datasets as { name: string; description?: string; estimatedSize?: string; fileCount?: number; confidence?: number }[]) ?? []

  const children: Record<string, unknown>[] = [
    { type: "Row", gap: 2, children: [
      { type: "Icon", name: "search" },
      { type: "Title", value: "Detected Datasets", size: "sm" },
    ]},
  ]

  if (datasets.length > 0) {
    for (const ds of datasets.slice(0, 6)) {
      const confidence = ds.confidence ? Math.round(ds.confidence * 100) : null
      const badgeColor = confidence && confidence >= 80 ? "success" : confidence && confidence >= 50 ? "warning" : "secondary"
      children.push({
        type: "Row", gap: 2, children: [
          { type: "Col", gap: 0, children: [
            { type: "Text", value: ds.name, size: "sm", weight: "semibold" },
            ...(ds.description ? [{ type: "Text", value: ds.description, size: "xs", color: "secondary", maxLines: 1 }] : []),
          ]},
          { type: "Spacer" },
          ...(ds.estimatedSize ? [{ type: "Caption", value: ds.estimatedSize }] : []),
          ...(confidence !== null ? [{ type: "Badge", label: `${confidence}%`, color: badgeColor }] : []),
        ],
      })
    }
  } else {
    children.push({ type: "Text", value: "No logical datasets detected", size: "xs", color: "secondary" })
  }

  return {
    type: "list",
    config: {
      prompt: "Detected Datasets",
      chatKitWidget: { type: "Card", children },
    },
    gridPosition: { x: 0, y: 6, w: 6, h: 2 },
  }
}

// ── Main builder ────────────────────────────────────────────────────────────

export function buildObservatoryWidgets(analysis: Record<string, unknown>): ObservatoryWidget[] {
  return [
    buildMetricsCard(analysis),
    buildStorageEvolution(analysis),
    buildDataComposition(analysis),
    buildLargestDomains(analysis),
    buildTopProducers(analysis),
    buildRecentEvents(analysis),
    buildInsightsCard(analysis),
    buildDatasetsCard(analysis),
  ]
}
