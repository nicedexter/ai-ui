/**
 * Deterministic widget builders for the Onboarding playbook.
 * Creates a vertical flow of widgets: welcome, metrics, form, resources, next steps.
 */

import type { UserIdentity } from "@ai-ui/shared"

interface OnboardingWidget {
  type: string
  config: {
    prompt: string
    chatKitWidget: Record<string, unknown>
  }
  gridPosition: { x: number; y: number; w: number; h: number }
}

export interface PlaybookDef {
  name: string
  description: string
  triggerPrompts: string[]
  tabName: string
  build: (context: OnboardingContext) => OnboardingWidget[]
}

export interface OnboardingContext {
  user: UserIdentity | null
  projectName?: string
  widgetCount?: number
  tabCount?: number
}

// ── Widget builders ─────────────────────────────────────────────────────────

function buildWelcomeCard(ctx: OnboardingContext): OnboardingWidget {
  const name = ctx.user?.name || "there"
  const role = ctx.user?.role || "user"

  return {
    type: "welcome",
    config: {
      prompt: "Welcome card",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "sparkle" },
              { type: "Title", value: `Welcome, ${name}!`, size: "md" },
            ],
          },
          { type: "Divider" },
          {
            type: "Text",
            value: `You're set up as **${role}** on this workspace. This onboarding page will guide you through the key features and help you get productive quickly.`,
            size: "sm",
          },
          {
            type: "Row", gap: 2, children: [
              { type: "Badge", label: "Onboarding", color: "discovery" },
              { type: "Badge", label: role, color: "info" },
            ],
          },
        ],
      },
    },
    gridPosition: { x: 0, y: 0, w: 12, h: 2 },
  }
}

function buildWorkspaceMetrics(ctx: OnboardingContext): OnboardingWidget {
  return {
    type: "metrics",
    config: {
      prompt: "Workspace overview",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "chart" },
              { type: "Title", value: "Workspace Overview", size: "sm" },
            ],
          },
          {
            type: "Row", gap: 4, align: "stretch", children: [
              {
                type: "Col", gap: 0, children: [
                  { type: "Caption", value: "Dashboard Tabs" },
                  { type: "Text", value: String(ctx.tabCount ?? 1), weight: "bold" },
                ],
              },
              {
                type: "Col", gap: 0, children: [
                  { type: "Caption", value: "Widgets" },
                  { type: "Text", value: String(ctx.widgetCount ?? 0), weight: "bold" },
                ],
              },
              {
                type: "Col", gap: 0, children: [
                  { type: "Caption", value: "Project" },
                  { type: "Text", value: ctx.projectName || "Default", weight: "bold" },
                ],
              },
              {
                type: "Col", gap: 0, children: [
                  { type: "Caption", value: "Status" },
                  { type: "Badge", label: "Getting Started", color: "success" },
                ],
              },
            ],
          },
        ],
      },
    },
    gridPosition: { x: 0, y: 2, w: 6, h: 2 },
  }
}

function buildGettingStartedForm(_ctx: OnboardingContext): OnboardingWidget {
  return {
    type: "form",
    config: {
      prompt: "Getting started preferences",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "settings" },
              { type: "Title", value: "Set Up Your Preferences", size: "sm" },
            ],
          },
          { type: "Text", value: "Customize your workspace to match your workflow.", size: "xs", color: "secondary" },
          {
            type: "Form",
            action: "set-preferences",
            children: [
              {
                type: "Input",
                name: "project_name",
                label: "Project Name",
                placeholder: "e.g. Genomics Research",
              },
              {
                type: "Select",
                name: "role",
                label: "Your Role",
                options: [
                  { label: "Researcher", value: "researcher" },
                  { label: "Data Engineer", value: "data-engineer" },
                  { label: "Project Manager", value: "pm" },
                  { label: "Administrator", value: "admin" },
                ],
              },
              {
                type: "Select",
                name: "theme",
                label: "Dashboard Theme",
                options: [
                  { label: "Data Analytics", value: "analytics" },
                  { label: "Project Management", value: "pm" },
                  { label: "Research Overview", value: "research" },
                  { label: "Custom", value: "custom" },
                ],
              },
              {
                type: "Button",
                label: "Save Preferences",
                action: "submit",
                variant: "primary",
              },
            ],
          },
        ],
      },
    },
    gridPosition: { x: 6, y: 2, w: 6, h: 2 },
  }
}

function buildResourcesList(_ctx: OnboardingContext): OnboardingWidget {
  return {
    type: "list",
    config: {
      prompt: "Resources and documentation",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "document" },
              { type: "Title", value: "Resources", size: "sm" },
            ],
          },
          {
            type: "Col", gap: 1, children: [
              {
                type: "Row", gap: 2, children: [
                  { type: "Badge", label: "Guide", color: "info" },
                  { type: "Text", value: "Creating your first widget", size: "sm" },
                ],
              },
              {
                type: "Row", gap: 2, children: [
                  { type: "Badge", label: "Guide", color: "info" },
                  { type: "Text", value: "Using the chat agent", size: "sm" },
                ],
              },
              {
                type: "Row", gap: 2, children: [
                  { type: "Badge", label: "Docs", color: "secondary" },
                  { type: "Text", value: "Widget library reference", size: "sm" },
                ],
              },
              {
                type: "Row", gap: 2, children: [
                  { type: "Badge", label: "Docs", color: "secondary" },
                  { type: "Text", value: "Data Observatory overview", size: "sm" },
                ],
              },
              {
                type: "Row", gap: 2, children: [
                  { type: "Badge", label: "API", color: "warning" },
                  { type: "Text", value: "Agent API documentation", size: "sm" },
                ],
              },
            ],
          },
        ],
      },
    },
    gridPosition: { x: 0, y: 4, w: 6, h: 2 },
  }
}

function buildNextSteps(_ctx: OnboardingContext): OnboardingWidget {
  return {
    type: "insights",
    config: {
      prompt: "Next steps",
      chatKitWidget: {
        type: "Card",
        children: [
          {
            type: "Row", gap: 2, children: [
              { type: "Icon", name: "check" },
              { type: "Title", value: "Next Steps", size: "sm" },
            ],
          },
          {
            type: "Insights",
            items: [
              {
                type: "suggestion",
                title: "Create your first widget",
                description: "Open the Chat panel and describe any widget — a chart, a metrics card, a table.",
                action: "Try it now",
              },
              {
                type: "suggestion",
                title: "Browse the widget library",
                description: "Click 'Widget library' in the Chat panel to see pre-built templates you can drag onto your dashboard.",
                action: "Open library",
              },
              {
                type: "suggestion",
                title: "Run the Data Observatory",
                description: "Click 'Data Observatory' to auto-scan your data directory and generate a full analytics dashboard.",
                action: "Launch observatory",
              },
              {
                type: "info",
                title: "Organize with tabs",
                description: "Click '+' in the tab bar to create new pages. Drag widgets between tabs to organize your workspace.",
              },
            ],
          },
        ],
      },
    },
    gridPosition: { x: 6, y: 4, w: 6, h: 2 },
  }
}

// ── Playbook definition ─────────────────────────────────────────────────────

export const onboardingPlaybook: PlaybookDef = {
  name: "Onboarding",
  description: "Welcome users and guide them through the workspace features",
  triggerPrompts: [
    "I'm new here",
    "Onboard me",
    "Set up my workspace",
    "Getting started",
    "Help me get started",
  ],
  tabName: "Onboarding",
  build: (ctx: OnboardingContext) => [
    buildWelcomeCard(ctx),
    buildWorkspaceMetrics(ctx),
    buildGettingStartedForm(ctx),
    buildResourcesList(ctx),
    buildNextSteps(ctx),
  ],
}

// ── Playbook registry ───────────────────────────────────────────────────────

const playbooks: PlaybookDef[] = [onboardingPlaybook]

export function findPlaybook(prompt: string): PlaybookDef | undefined {
  const lower = prompt.toLowerCase()
  return playbooks.find(p =>
    p.triggerPrompts.some(t => lower.includes(t.toLowerCase()))
  )
}

export function buildOnboardingWidgets(ctx: OnboardingContext): OnboardingWidget[] {
  return onboardingPlaybook.build(ctx)
}
