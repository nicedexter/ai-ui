import type { Context } from "hono"
import { Agent, run, setDefaultOpenAIClient } from "@openai/agents"
import OpenAI from "openai"
import { filesystemScanTool } from "../lib/tools.js"
import { buildObservatoryWidgets } from "../lib/observatory-widgets.js"

const baseURL = process.env.OPENAI_BASE_URL ?? process.env.OPEN_API_URL ?? undefined

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "empty",
  baseURL,
})

setDefaultOpenAIClient(openaiClient)

const MODEL = process.env.LLM_NAME || "gpt-4o"

const scannerAgent = new Agent({
  name: "Filesystem Scanner",
  model: MODEL,
  instructions:
    "You are a filesystem scanner. When asked to analyze data, use the filesystem_scan tool to collect metadata. " +
    "Return the raw scan results as-is in a ```json block. Do not summarize or modify the data.",
  // @ts-expect-error: custom tool type
  tools: [filesystemScanTool],
})

function extractJson(output: string): string {
  const match = output.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
  if (match?.[1]) return match[1]
  const start = output.indexOf("{")
  if (start !== -1) {
    let depth = 0, end = -1
    for (let i = start; i < output.length; i++) {
      if (output[i] === "{") depth++
      else if (output[i] === "}") { depth--; if (depth === 0) { end = i; break } }
    }
    if (end > start) return output.slice(start, end + 1)
  }
  return output
}

export async function observatoryRoute(c: Context) {
  const { prompt } = (await c.req.json()) as { prompt?: string }

  console.log("[observatory] Starting pipeline (scan → deterministic widgets)")
  console.log("[observatory] Model:", MODEL, "| baseURL:", baseURL)

  try {
    // Stage 1: Scan filesystem via LLM agent (uses tool call)
    console.log("[observatory] Scanning filesystem...")
    const scanResult = await run(scannerAgent, prompt || "Scan the data directory and return the results.")
    const scanOutput = scanResult.finalOutput ?? ""
    console.log("[observatory] Scan done. Output length:", scanOutput.length)
    const scanData = extractJson(scanOutput)

    // Stage 2: Build analysis deterministically from scan data (no LLM)
    let scan: Record<string, unknown>
    try {
      scan = JSON.parse(scanData) as Record<string, unknown>
    } catch {
      console.error("[observatory] Failed to parse scan output as JSON. Raw (first 300):", scanData.slice(0, 300))
      // Re-run scanner with a more explicit prompt
      console.log("[observatory] Retrying scan with explicit JSON instruction...")
      const retryResult = await run(scannerAgent, "Use the filesystem_scan tool to scan the data directory. Return ONLY the tool output as JSON.")
      const retryOutput = retryResult.finalOutput ?? ""
      const retryData = extractJson(retryOutput)
      scan = JSON.parse(retryData) as Record<string, unknown>
    }
    const scanInner = (scan.scan ?? scan) as Record<string, unknown>
    const summary = scanInner.summary as Record<string, unknown> | undefined
    console.log("[observatory] Scan summary:", JSON.stringify(summary))

    const analysis: Record<string, unknown> = {
      title: "AI Data Observatory",
      summary: `Workspace contains ${summary?.totalFiles ?? 0} files (${(summary?.totalSizeFormatted as string) ?? "0 B"}) across ${summary?.totalFolders ?? 0} folders.`,
      metrics: {
        totalFiles: String(summary?.totalFiles ?? 0),
        totalStorage: (summary?.totalSizeFormatted as string) ?? "0 B",
        totalFolders: String(summary?.totalFolders ?? 0),
        growth30d: "N/A",
      },
      storageEvolution: (scanInner.growthTimeline as unknown[]) ?? [],
      dataComposition: ((scanInner.typeDistribution as Array<Record<string, unknown>>) ?? []).map(t => ({
        type: t.extension, sizeGB: Math.round((t.size as number) / (1024 * 1024 * 1024) * 100) / 100, percentage: 0,
      })),
      largestDomains: ((scanInner.folderBreakdown as Array<Record<string, unknown>>) ?? []).slice(0, 8).map(f => ({
        domain: f.folder, sizeGB: Math.round((f.size as number) / (1024 * 1024 * 1024) * 100) / 100,
      })),
      topProducers: [],
      recentEvents: ((scanInner.recentFiles as Array<Record<string, unknown>>) ?? []).slice(0, 8).map(f => ({
        event: "File modified", path: f.path, date: (f.modified as string)?.slice(0, 10), size: f.size,
      })),
      insights: [
        { type: "info", title: "Scan complete", description: `Found ${summary?.totalFiles ?? 0} files in ${summary?.totalFolders ?? 0} folders.`, action: "Browse data" },
      ],
      datasets: [],
    }

    const widgets = buildObservatoryWidgets(analysis)
    console.log("[observatory] Built", widgets.length, "widgets. Types:", widgets.map(w => w.type))

    return c.json({
      success: true,
      analysis: {
        title: analysis.title as string,
        summary: analysis.summary as string,
      },
      widgets,
    })
  } catch (error: unknown) {
    console.error("[observatory] Pipeline error:", error)
    return c.json(
      { success: false, error: (error as Error)?.message || String(error) },
      500
    )
  }
}
