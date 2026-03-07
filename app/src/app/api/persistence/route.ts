import fs from "fs"
import path from "path"
import { MCP_CONFIG } from "@/config/mcp"

const DASHBOARD_FILE = path.join(MCP_CONFIG.persistenceRoot, "dashboard.json")
const CHAT_FILE = path.join(MCP_CONFIG.persistenceRoot, "chat-history.json")

export async function GET() {
  const result: Record<string, unknown> = {}

  try {
    if (fs.existsSync(DASHBOARD_FILE)) {
      const raw = await fs.promises.readFile(DASHBOARD_FILE, "utf-8")
      result.dashboard = JSON.parse(raw)
    }
  } catch {
    // ignore
  }

  try {
    if (fs.existsSync(CHAT_FILE)) {
      const raw = await fs.promises.readFile(CHAT_FILE, "utf-8")
      result.chatHistory = JSON.parse(raw)
    }
  } catch {
    // ignore
  }

  return Response.json(result)
}

export async function POST(req: Request) {
  const body = await req.json()

  try {
    await fs.promises.mkdir(MCP_CONFIG.persistenceRoot, { recursive: true })

    if (body.dashboard) {
      await fs.promises.writeFile(
        DASHBOARD_FILE,
        JSON.stringify(body.dashboard, null, 2),
        "utf-8"
      )
    }

    if (body.chatHistory) {
      await fs.promises.writeFile(
        CHAT_FILE,
        JSON.stringify(body.chatHistory, null, 2),
        "utf-8"
      )
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error("Persistence save error:", error)
    return Response.json(
      { success: false, error: String(error) },
      { status: 500 }
    )
  }
}
