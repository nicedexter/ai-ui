# FS.16.WEB-BE: Onboarding Agent

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** L

## Summary

An AI agent (or scenario/playbook) that onboards users into a project by auto-generating a dashboard page with contextual widgets: visualizations, diagrams, metrics, forms, and guided flows. The agent builds an "Onboarding" page that alternates between explanatory content, interactive forms, and data visualizations.

## Context (from existing material)

> "un agent ou un scenario appeler book qui serait onboard moi dans le projet et du coup l'agent il peut creer a gauche sur la page en Boarding, avec des widgets, visualisation un flow en fait dans lequel alterne diagramme metrique, mesure cetera"
>
> "inline forms can be good for onboarding, like create a new project"

## Functional Spec

### Onboarding Flow

User prompts: "Onboard me into [project]" or "Set up my workspace"

The agent:
1. Gathers project context (from MCP, RAG, or filesystem)
2. Creates a new tab named "Onboarding"
3. Populates it with a vertical flow of widgets:
   - **Welcome card** — project name, description, team info
   - **Architecture diagram** — visual overview (Mermaid or image)
   - **Key metrics** — project health indicators
   - **Getting started form** — inline form to configure user preferences
   - **Resources list** — links to docs, repos, contacts
   - **Next steps checklist** — interactive task list

### Inline Forms

- Form widgets use ChatKit-style form components (Input, Select, Button)
- Form submission triggers agent actions (e.g., "create project", "set preferences")
- Form results update other widgets on the page in real time

### Playbook System

- Onboarding is one instance of a "playbook" — a reusable scenario template
- Playbooks are JSON definitions with:
  - `name`, `description`, `triggerPrompt`
  - `steps[]` — ordered list of widgets to generate
  - `context` — what data sources to query
- Future playbooks: "Project Review", "Sprint Dashboard", "Data Audit"

### Agent Integration

- The onboarding agent can be a pluggable external agent (e.g., "plug-in charles agent")
- Agent receives project context and user identity
- Agent produces a series of widget definitions that the system places sequentially

## Acceptance Criteria

- [ ] Agent responds to onboarding prompts by creating a new tab with widgets
- [ ] At least 4 widget types in the onboarding flow (card, metrics, form, list)
- [ ] Inline form widget captures user input and sends to agent
- [ ] Form submission can trigger widget updates on the same page
- [ ] Playbook definition format documented and loadable from JSON
- [ ] Onboarding page has a logical vertical flow (top-to-bottom narrative)
- [ ] Agent uses user identity context for personalization

## Technical Notes

- Playbook JSON stored alongside widget templates in the registry
- Form widget: new widget type with `config.fields[]` defining inputs
- Form actions: POST to `/api/agent` with form data, agent returns updated widgets
- Extend Layout Agent to support sequential vertical layouts (not just grid)
- ChatKit form reference: `https://widgets.chatkit.studio/components/form`

## Dependencies

- FS.4 (backend agent)
- FS.11 (layout agent)
- FS.12 (user identity — for personalization)
- FS.3 (tab management — creating onboarding tab)

## Out of Scope

- Multi-step wizard with branching logic
- Progress tracking across sessions (v1 is single-session onboarding)
- Custom playbook editor UI (playbooks authored as JSON in v1)
