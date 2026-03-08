import type { Context } from "hono"
import OpenAI from "openai"
import { setDefaultOpenAIClient } from "@openai/agents"

export async function chatkitSessionRoute(c: Context) {
  const baseURL = process.env.OPENAI_BASE_URL ?? process.env.OPEN_API_URL ?? undefined

  try {
    const openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || "empty",
      baseURL,
    })

    setDefaultOpenAIClient(openaiClient)

    // @ts-expect-error — chatkit.sessions.create may not be in current types
    const session = await openaiClient.chatkit.sessions.create({})
    return c.json({ client_secret: session.client_secret })
  } catch (error) {
    console.error("ChatKit session error:", error)
    return c.json({ error: "Failed to create ChatKit session" }, 500)
  }
}
