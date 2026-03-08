import type { Context } from "hono"
import fs from "fs/promises"
import path from "path"
import { MCP_CONFIG } from "../config/mcp.js"

const WIDGETS_DIR = path.join(MCP_CONFIG.persistenceRoot, "existing_material")

function inferCategory(name: string, preview?: Record<string, unknown>): string {
  const lower = name.toLowerCase()
  if (lower.includes("chart") || lower.includes("trend") || lower.includes("snapshot") || lower.includes("data")) return "charts"
  if (lower.includes("folder") || lower.includes("overview") || lower.includes("file")) return "tools"
  if (lower.includes("email") || lower.includes("send") || lower.includes("form")) return "forms"
  if (lower.includes("metric") || lower.includes("kpi") || lower.includes("stat")) return "metrics"
  if (lower.includes("table") || lower.includes("list") || lower.includes("report")) return "tables"
  if (lower.includes("gallery") || lower.includes("image")) return "galleries"
  if (preview && JSON.stringify(preview).includes('"Chart"')) return "charts"
  if (preview && JSON.stringify(preview).includes('"Form"')) return "forms"
  return "tools"
}

function generateInitialPrompt(name: string, schema?: Record<string, unknown>): string {
  const required = (schema?.required as string[]) || []
  if (required.length > 0) {
    const fields = required.slice(0, 5).join(", ")
    return `Configure your "${name}" widget. Key fields: ${fields}. What data would you like to display?`
  }
  return `Configure your "${name}" widget. What data would you like to display?`
}

function decodeDefaultState(encodedWidget: string): Record<string, unknown> | undefined {
  try {
    const decoded = JSON.parse(Buffer.from(encodedWidget, "base64").toString("utf-8"))
    return decoded.defaultState
  } catch {
    return undefined
  }
}

export async function widgetsRoute(c: Context) {
  try {
    const entries = await fs.readdir(WIDGETS_DIR)
    const widgetFiles = entries.filter(f => f.endsWith(".widget") || f.endsWith(".json"))

    const widgets = await Promise.all(
      widgetFiles.map(async (filename) => {
        const content = await fs.readFile(path.join(WIDGETS_DIR, filename), "utf-8")
        try {
          const parsed = JSON.parse(content)
          const name = parsed.name || filename.replace(/\.(widget|json)$/, "")
          const preview = parsed.outputJsonPreview || parsed
          const category = parsed.category || inferCategory(name, preview)
          return {
            filename,
            name,
            version: parsed.version,
            category,
            initialPrompt: parsed.initialPrompt || generateInitialPrompt(name, parsed.jsonSchema),
            jsonSchema: parsed.jsonSchema,
            outputJsonPreview: parsed.outputJsonPreview,
            defaultState: parsed.encodedWidget ? decodeDefaultState(parsed.encodedWidget) : undefined,
            template: parsed.template,
            ...(parsed.outputJsonPreview ? {} : { outputJsonPreview: parsed }),
          }
        } catch {
          return null
        }
      })
    )

    return c.json(widgets.filter(Boolean))
  } catch (error) {
    console.error("Failed to load widgets:", error)
    return c.json([])
  }
}
