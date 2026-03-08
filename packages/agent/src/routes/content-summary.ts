import type { Context } from "hono"
import { contentSummaryTool } from "../lib/tools.js"

export async function contentSummaryRoute(c: Context) {
  const result = await contentSummaryTool.invoke(null, JSON.stringify({}))
  if (result.success) {
    return c.json({ role: "assistant", content: "Content summary generated", summary: result.summary })
  }
  return c.json({ role: "assistant", content: "Failed to generate content summary", error: result.error }, 500)
}
