# FS.17.WEB: ChatKit Widget Integration

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** L

## Summary

Integrate OpenAI's ChatKit widget system natively into the dashboard grid. Widgets are defined in ChatKit's JSON format and rendered using ChatKit's own rendering engine — not reimplemented as custom React components. The agent produces ChatKit widget definitions, and the dashboard renders them using ChatKit's SDK.

## Context (from existing material)

> "Le front-end est base sur Next.js. Le agentic framework base sur Server-Side Next.js et chatkit."
> "librairie de widgets preconfigures (https://developers.openai.com/api/docs/guides/chatkit-widgets) (https://developers.openai.com/api/docs/guides/chatkit-actions)"
> "use ChatKitServer ?"

The `.widget` files in `existing_material/` are already in ChatKit's native format with template, jsonSchema, defaultState, and encodedWidget.

## Functional Spec

### ChatKit SDK Integration

- Install and configure the ChatKit SDK (`@openai/chatkit` or equivalent)
- Use `ChatKitServer` for server-side widget rendering in Next.js API routes
- Use ChatKit's client-side renderer to display widgets inside `WidgetCard` on the grid

### Widget Definition Format

Widgets use ChatKit's native `.widget` format:
```json
{
  "version": "1.0",
  "name": "AI Data Snapshot",
  "template": "...(ChatKit Jinja template)...",
  "jsonSchema": { ... },
  "outputJsonPreview": { ... },
  "encodedWidget": "base64..."
}
```

- `template` — ChatKit Jinja template with `{{ var | tojson }}` bindings
- `jsonSchema` — JSON Schema for widget state validation
- `outputJsonPreview` — pre-resolved JSON tree for preview rendering
- `encodedWidget` — base64-encoded full widget definition (ChatKit native)

### Rendering Pipeline

1. Agent generates a ChatKit widget definition (JSON or encodedWidget)
2. Widget state (data) is resolved from: defaults, agent response, user input, MCP data
3. ChatKit SDK renders the widget tree natively inside the dashboard `WidgetCard`
4. Actions (confirm, cancel, onClickAction, onSubmitAction) are routed to an action dispatcher

### Supported ChatKit Components

All native ChatKit components are supported via the SDK — no custom mapping needed:
Card, Col, Row, Title, Text, Caption, Chart, Divider, Spacer, Badge, Icon, Box, Button, Input, Select, Form, Image, etc.

### Actions & Events

- ChatKit widget actions (`{ type: "dashboard.open", payload: {...} }`) dispatched to a central handler
- Handler can: call the agent, update widget state, navigate tabs, trigger other widgets
- Form submissions captured and forwarded to the agent for processing

### Widget State Management

- Each widget instance stores its `state` object in the dashboard store
- State populated from: `defaultState` in the `.widget` definition, agent responses, form inputs
- State changes re-render the ChatKit widget via the SDK

## Acceptance Criteria

- [ ] ChatKit SDK installed and configured in the Next.js project
- [ ] `WidgetCard` renders ChatKit widgets using the SDK's native renderer
- [ ] `AI Data Snapshot.widget` renders correctly with its default state
- [ ] `Folder overview.widget` renders correctly with its default state
- [ ] `send-email.json` renders as an interactive form with editable fields
- [ ] Charts render natively via ChatKit (line, bar, pie)
- [ ] Form widgets capture input and dispatch actions
- [ ] Widget actions routed to the action dispatcher
- [ ] Agent can produce new ChatKit widget definitions that render immediately
- [ ] ChatKitServer used for server-side widget generation in API routes

## Technical Notes

- ChatKit docs: `https://developers.openai.com/api/docs/guides/chatkit-widgets`
- ChatKit actions: `https://developers.openai.com/api/docs/guides/chatkit-actions`
- ChatKit widget studio: `https://widgets.chatkit.studio/`
- The `encodedWidget` field in `.widget` files is a base64-encoded ChatKit widget — can be decoded and rendered directly
- ChatKitServer handles template resolution (Jinja) server-side — no need to implement our own template engine
- Action dispatcher: thin layer that maps ChatKit action types to dashboard store operations

## Dependencies

- FS.2 (dashboard grid — WidgetCard hosts ChatKit content)
- FS.4 (backend agent — produces ChatKit widget definitions)
- FS.13 (widget library — provides `.widget` definitions)

## Out of Scope

- Custom component authoring outside ChatKit's component set
- Reimplementing ChatKit components as standalone React components
- ChatKit widget marketplace
