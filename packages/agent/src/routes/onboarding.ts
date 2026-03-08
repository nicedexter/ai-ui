import type { Context } from "hono"
import type { UserIdentity } from "@ai-ui/shared"
import { buildOnboardingWidgets } from "../lib/onboarding-widgets.js"

export async function onboardingRoute(c: Context) {
  try {
    const body = (await c.req.json()) as {
      user?: UserIdentity | null
      projectName?: string
      widgetCount?: number
      tabCount?: number
    }

    const widgets = buildOnboardingWidgets({
      user: body.user ?? null,
      projectName: body.projectName,
      widgetCount: body.widgetCount ?? 0,
      tabCount: body.tabCount ?? 1,
    })

    return c.json({ success: true, tabName: "Onboarding", widgets })
  } catch (error: unknown) {
    console.error("Onboarding error:", error)
    return c.json(
      { success: false, error: (error as Error)?.message || String(error) },
      500
    )
  }
}
