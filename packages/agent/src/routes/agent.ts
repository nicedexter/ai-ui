import type { Context } from "hono"
import { Agent, run, setDefaultOpenAIClient } from "@openai/agents"
import OpenAI from "openai"
import type { AgentContext } from "@ai-ui/shared"
import { saveDashboardTool, contentSummaryTool, listWidgetsTool } from "../lib/tools.js"

const baseURL = process.env.OPENAI_BASE_URL ?? process.env.OPEN_API_URL ?? undefined

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "empty",
  baseURL,
})

console.log("OpenAI client configured:", { baseURL, apiKey: process.env.OPENAI_API_KEY ? "set" : "empty" })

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

const CHATKIT_SPEC = `
You MUST always include a "chatKitWidget" field in the config. This is a component tree that renders the widget visually.
Available ChatKit component types:

LAYOUT:
- Card: { type: "Card", size?: "sm"|"lg", children: [...] } — main container
- Col: { type: "Col", gap?: number, children: [...] } — vertical flex
- Row: { type: "Row", gap?: number, align?: string, children: [...] } — horizontal flex
- Box: { type: "Box", background?: "surface-elevated-secondary", radius?: "sm"|"lg", padding?: number, children: [...] }

TYPOGRAPHY:
- Title: { type: "Title", value: "...", size?: "sm"|"lg" }
- Text: { type: "Text", value: "...", size?: "xs"|"sm", color?: "secondary"|"tertiary"|"emphasis", weight?: "semibold"|"bold" }
- Caption: { type: "Caption", value: "...", color?: "secondary" }

DATA:
- Chart: { type: "Chart", data: [{month: "Jan", value: 10}, ...], series: [{type: "line"|"bar"|"pie", dataKey: "value"}], xAxis: {dataKey: "month"}, height?: 150 }

VISUAL:
- Badge: { type: "Badge", label: "...", color?: "success"|"danger"|"warning"|"info"|"discovery"|"secondary" }
- Icon: { type: "Icon", name: "document"|"sparkle"|"folder"|"chart"|"user"|"settings"|"search"|"star"|"check"|"warning"|"error" }
- Divider: { type: "Divider" }
- Image: { type: "Image", src: "...", alt: "..." }

INTERACTIVE:
- Button: { type: "Button", label: "...", variant?: "outline", size?: "sm", style?: "primary" }
- Input: { type: "Input", name: "...", placeholder: "..." }
- Select: { type: "Select", name: "...", options: [{label: "...", value: "..."}] }
- Form: { type: "Form", children: [...] }

EXAMPLE — a metrics widget:
{
  "type": "metrics",
  "config": {
    "prompt": "Current weather",
    "chatKitWidget": {
      "type": "Card",
      "children": [
        { "type": "Row", "gap": 2, "children": [
          { "type": "Icon", "name": "star" },
          { "type": "Title", "value": "Current Weather" }
        ]},
        { "type": "Row", "gap": 3, "children": [
          { "type": "Col", "children": [
            { "type": "Text", "value": "Temperature", "size": "xs", "color": "secondary" },
            { "type": "Text", "value": "22°C", "size": "sm", "weight": "bold" }
          ]},
          { "type": "Col", "children": [
            { "type": "Text", "value": "Condition", "size": "xs", "color": "secondary" },
            { "type": "Badge", "label": "Sunny", "color": "success" }
          ]}
        ]}
      ]
    }
  }
}
`

const mainAgent = new Agent({
  name: "Dashboard Builder",
  model: MODEL,
  instructions:
    "You are a Dashboard Builder agent. You help users design dashboard widgets. " +
    "Given a user request, propose useful widgets or layout ideas. " +
    "When you propose a widget, respond with a short text explanation, then include a ```json block with the widget definition. " +
    "CRITICAL: Every widget MUST include a chatKitWidget field with a visual component tree. " +
    "Never return a widget without chatKitWidget — the widget will not render without it. " +
    "\n" + CHATKIT_SPEC + "\n" +
    "If the user asks to rearrange, reorganize, or optimize the layout, hand off to the Layout Agent. " +
    "If the user asks about available widgets, what widgets exist, or wants to browse the catalog, use the list_widgets tool to show them what's available.",
  handoffs: [layoutAgent],
  // @ts-expect-error: custom tool type mismatch
  tools: [saveDashboardTool, contentSummaryTool, listWidgetsTool],
})

export async function agentRoute(c: Context) {
  const { messages, context } = (await c.req.json()) as {
    messages: { role: string; content: string }[]
    context?: AgentContext
  }

  const lastUserMessage = messages[messages.length - 1]?.content ?? ""

  const dashboardContext = context
    ? `Current dashboard: ${context.widgets?.length ?? 0} widgets on active tab (${context.activeTabId}).
User: ${context.userIdentity?.name ?? "Anonymous"} (${context.userIdentity?.role ?? "user"}).`
    : "No dashboard context provided."

  const prompt = `Dashboard context:\n${dashboardContext}\n\nUser request:\n${lastUserMessage}`

  try {
    const result = await run(mainAgent, prompt)
    const finalOutput = result.finalOutput ?? "I couldn't generate a response. Please try again."

    const jsonMatch = finalOutput.match(/```json\s*([\s\S]*?)\s*```/)
    let responseContent: unknown = finalOutput
    if (jsonMatch && jsonMatch[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1])
        const cleanObject = (obj: unknown): unknown => {
          if (Array.isArray(obj)) return obj.map(item => cleanObject(item));
          if (obj && typeof obj === 'object') {
            const result: Record<string, unknown> = { ...(obj as Record<string, unknown>) };
            delete result['widget'];
            delete result['layout'];
            for (const key in result) result[key] = cleanObject(result[key]);
            return result;
          }
          return obj;
        };
        responseContent = cleanObject(parsed);
      } catch {
        // keep raw string
      }
    }

    if (typeof responseContent === 'string') {
      try {
        const firstBrace = responseContent.indexOf('{');
        const lastBrace = responseContent.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
          const jsonSubstring = responseContent.slice(firstBrace, lastBrace + 1);
          const rawParsed = JSON.parse(jsonSubstring);
          if (rawParsed && typeof rawParsed === 'object') {
            const obj = rawParsed as Record<string, unknown>;
            delete obj.widget;
            delete obj.layout;
          }
          responseContent = rawParsed;
        }
      } catch {
        // keep original string
      }
    }

    return c.json({ role: "assistant", content: responseContent })
  } catch (error: unknown) {
    console.error("Agent backend error:", error)
    return c.json({
      role: "assistant",
      content: "The agent backend encountered an error. Please try again.",
      _debug_error: (error as Error)?.message || String(error),
    }, 500)
  }
}
