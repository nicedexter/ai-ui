import { Agent, run, setDefaultOpenAIClient } from "@openai/agents"
import OpenAI from "openai"
import type { AgentContext } from "@/lib/types"
import { saveDashboardTool } from "@/lib/tools"

// Configure OpenAI client to use local OSS server (OpenAI-compatible)
const baseURL = process.env.OPENAI_BASE_URL ?? process.env.OPEN_API_URL ?? undefined

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "empty",
  baseURL,
})

console.log("OpenAI client configured:", {
  baseURL,
  apiKey: process.env.OPENAI_API_KEY ? "set" : "empty",
})

setDefaultOpenAIClient(openaiClient)

const MODEL = process.env.LLM_NAME || "gpt-4o"

const layoutAgent = new Agent({
  name: "Layout Agent",
  model: MODEL,
  instructions:
    "You are a Layout Agent. You rearrange dashboard widgets on a 12-column grid. " +
    "Given the current widgets with their positions, propose an optimized layout. " +
    "You MUST respond with a ```json block containing an array of layout items: " +
    '[ { "i": "<widget-id>", "x": 0, "y": 0, "w": 4, "h": 2 }, ... ]. ' +
    "The grid has 12 columns. Each widget must fit within columns 0-11. " +
    "Arrange widgets logically: important/large ones at top, related ones grouped together. " +
    "Minimize empty space while keeping the layout readable.",
})

const mainAgent = new Agent({
  name: "Dashboard Builder",
  model: MODEL,
  instructions:
    "You are a Dashboard Builder agent. You help users design dashboard widgets. " +
    "Given a user request, propose useful widgets or layout ideas. " +
    "When you propose a widget, you MUST include a valid JSON representation of the widget configuration wrapped in a ```json block. " +
    'The JSON should follow this structure: { "type": "chart" | "metrics" | "table", "config": { "prompt": "...", "chatKitWidget": { ... } } }. ' +
    "If the user asks to rearrange, reorganize, or optimize the layout, hand off to the Layout Agent.",
  handoffs: [layoutAgent],
  // @ts-ignore: suppress type mismatch for custom tool
  // @ts-expect-error: custom tool type mismatch resolved by const assertions
  tools: [saveDashboardTool],
})

export async function POST(req: Request) {

  const { messages, context } = (await req.json()) as {
    messages: { role: string; content: string }[]
    context?: AgentContext
  }

  const lastUserMessage = messages[messages.length - 1]?.content ?? ""

  const dashboardContext = context
    ? `Current dashboard: ${context.widgets?.length ?? 0} widgets on active tab (${context.activeTabId}).
User: ${context.userIdentity?.name ?? "Anonymous"} (${context.userIdentity?.role ?? "user"}).`
    : "No dashboard context provided."

  const prompt = `Dashboard context:
${dashboardContext}

User request:
${lastUserMessage}`

  try {
    const result = await run(mainAgent, prompt)
    const finalOutput = result.finalOutput ?? "I couldn't generate a response. Please try again."
    let widget = undefined
    let layout = undefined

    // Try to extract JSON from a markdown block
    const jsonMatch = finalOutput.match(/```json\s*([\s\S]*?)\s*```/)
    if (jsonMatch && jsonMatch[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1])
        // Layout Agent returns an array of layout items
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].i) {
          layout = parsed
        }
        // Widget Builder returns a single widget object
        else if (parsed.type && parsed.config) {
          widget = {
            ...parsed,
            chatContext: messages,
          }
        }
      } catch (e) {
        console.error("Failed to parse agent JSON", e)
      }
    }

    return Response.json({
      role: "assistant",
      content: finalOutput,
      widget,
      layout,
    })
  } catch (error: unknown) {
    console.error("Agent backend error:", error)
    return Response.json(
      {
        role: "assistant",
        content:
          "The agent backend encountered an error while processing your request. Please try again in a moment.",
        _debug_error: (error as Error)?.message || String(error),
        _debug_stack: (error as Error)?.stack,
      },
      { status: 500 }
    )
  }
}
