# Architecture & Technical Design

**Project:** Generative Page Builder
**Author:** Manuel Spuhler
**Date:** 2026-03-06
**Status:** Draft

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Browser                           │
│                                                      │
│  ┌─────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │ Header  │  │  Tab Bar     │  │ Edit Toggle    │  │
│  └─────────┘  └──────────────┘  └────────────────┘  │
│                                                      │
│  ┌──────────────────────┐  ┌──────────────────────┐  │
│  │                      │  │   Chat Sidebar       │  │
│  │   Dashboard Grid     │  │   (ChatKit)          │  │
│  │   (react-grid-layout)│  │                      │  │
│  │                      │  │   - Global chat      │  │
│  │   ┌──────┐ ┌──────┐  │  │   - Widget previews  │  │
│  │   │Widget│ │Widget│  │  │   - Drag source      │  │
│  │   │      │ │      │  │  │                      │  │
│  │   └──────┘ └──────┘  │  └──────────────────────┘  │
│  │                      │         overlay ↑           │
│  └──────────────────────┘                             │
│                                                      │
│           Zustand Store (dashboard state)             │
└──────────────────┬───────────────────────────────────┘
                   │ SSE stream
                   ▼
┌──────────────────────────────────────────────────────┐
│              Next.js Server (API Route)               │
│                                                       │
│  POST /api/agent                                      │
│  ┌─────────────────────────────────────────────────┐  │
│  │  OpenAI Agents SDK                                │  │
│  │  - Agent with tools + MCP servers                │  │
│  │  - Streaming (native)                            │  │
│  │  - Layout Agent (handoff)                        │  │
│  └──────────┬──────────────────────────────────────┘  │
│             │ MCP protocol                            │
│             ▼                                         │
│  ┌─────────────────────┐                              │
│  │ desktop-commander    │                              │
│  │ MCP Server           │                              │
│  │                      │                              │
│  │ - Read content/      │                              │
│  │ - Read/write         │                              │
│  │   dashboard.json     │                              │
│  │ - Read/write         │                              │
│  │   chat-history.json  │                              │
│  └─────────────────────┘                              │
└──────────────────────────────────────────────────────┘
```

## 2. Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 15 (App Router) | SSR + API routes in one project, TypeScript-first |
| Package manager | pnpm | Per existing material |
| Chat UI | OpenAI ChatKit | Native widget rendering, actions, streaming support |
| Grid layout | `react-grid-layout` | Mature, 12-column grid, drag/resize/snap built-in |
| Drag & drop | `dnd-kit` | Cross-container drag (chat -> grid, widget -> tab header) |
| State management | Zustand | Lightweight, works well with React 19, no boilerplate |
| Agent framework | OpenAI Agents SDK (`@openai/agents`) | Native MCP support, tool calling, agent handoffs, streaming — same ecosystem as ChatKit |
| Styling | Tailwind CSS | Utility-first, fast iteration |

## 3. Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Dashboard page (single route)
│   └── api/
│       └── agent/
│           └── route.ts            # POST handler — agent endpoint
│
├── components/
│   ├── header/
│   │   ├── Header.tsx              # Top bar: logo, tabs, edit toggle
│   │   └── TabBar.tsx              # Tab management (add, rename, reorder, delete)
│   │
│   ├── grid/
│   │   ├── DashboardGrid.tsx       # react-grid-layout wrapper per tab
│   │   ├── WidgetCard.tsx          # Widget container (header + content + controls)
│   │   ├── WidgetContent.tsx       # Dynamic ChatKit widget renderer
│   │   ├── InlineEditor.tsx        # Mini chat below widget for editing
│   │   └── EmptyState.tsx          # "Design a widget..." message
│   │
│   ├── chat/
│   │   ├── ChatSidebar.tsx         # Resizable overlay panel
│   │   ├── ChatProvider.tsx        # ChatKit + useChat integration
│   │   └── DraggablePreview.tsx    # Widget preview with dnd-kit drag handle
│   │
│   └── ui/                         # Shared primitives (Button, Dialog, etc.)
│
├── stores/
│   ├── dashboard-store.ts          # Zustand: tabs, widgets, grid layouts
│   ├── chat-store.ts               # Zustand: global chat state, inline editors
│   └── ui-store.ts                 # Zustand: edit mode, sidebar open, active tab
│
├── lib/
│   ├── agents.ts                  # Agent definitions (main agent + layout agent)
│   ├── tools.ts                   # Custom tool definitions
│   ├── persistence.ts             # Read/write dashboard.json & chat-history.json via MCP
│   └── types.ts                   # Shared TypeScript types
│
└── config/
    └── mcp.ts                     # MCP server configuration (desktop-commander)
```

## 4. State Management (Zustand)

### Why Zustand over alternatives

- **vs React Context:** Context causes full subtree re-renders; Zustand has granular subscriptions. Critical for a grid with many widgets.
- **vs Redux:** Too much boilerplate for this scope. Zustand is ~1KB, zero setup.
- **vs ChatKit-only:** ChatKit manages chat state, but we need separate state for dashboard layout, tabs, edit mode, and undo. Zustand handles the non-chat state; ChatKit handles the chat.

### Store design

```typescript
// dashboard-store.ts
interface DashboardStore {
  tabs: Tab[]
  activeTabId: string

  // Tab operations
  addTab: () => void
  removeTab: (tabId: string) => void
  renameTab: (tabId: string, name: string) => void
  reorderTabs: (fromIndex: number, toIndex: number) => void
  setActiveTab: (tabId: string) => void

  // Widget operations
  addWidget: (tabId: string, widget: Widget) => void
  removeWidget: (tabId: string, widgetId: string) => void
  updateWidget: (tabId: string, widgetId: string, updates: Partial<Widget>) => void
  duplicateWidget: (tabId: string, widgetId: string) => void
  updateLayout: (tabId: string, layout: GridLayout[]) => void

  // Undo
  undoStack: UndoAction[]
  undo: () => void
}

// ui-store.ts
interface UIStore {
  editMode: boolean
  sidebarOpen: boolean
  sidebarWidth: number
  inlineEditWidgetId: string | null

  toggleEditMode: () => void
  toggleSidebar: () => void
  setSidebarWidth: (width: number) => void
  setInlineEdit: (widgetId: string | null) => void
}
```

### Persistence sync

Dashboard state syncs to `dashboard.json` on every mutation via a Zustand middleware:

```typescript
// Simplified — debounced write after each state change
const persistMiddleware = (config) => (set, get, api) => {
  const result = config(
    (...args) => {
      set(...args)
      debouncedSave(get()) // POST to /api/persist or agent writes via MCP
    },
    get,
    api
  )
  return result
}
```

## 5. JSON Schemas

### dashboard.json

```json
{
  "id": "default",
  "name": "My Dashboard",
  "activeTabId": "tab-1",
  "tabs": [
    {
      "id": "tab-1",
      "name": "Dashboard",
      "order": 0,
      "widgets": [
        {
          "id": "widget-abc",
          "type": "dynamic",
          "config": {
            "prompt": "Show active users by department",
            "chatKitWidget": { ... },
            "displayOptions": {}
          },
          "gridPosition": {
            "x": 0,
            "y": 0,
            "w": 4,
            "h": 2
          },
          "chatContext": [
            { "role": "user", "content": "Show active users by department" },
            { "role": "assistant", "content": "...", "widget": { ... } }
          ],
          "createdAt": "2026-03-06T10:00:00Z",
          "updatedAt": "2026-03-06T10:05:00Z"
        }
      ]
    }
  ],
  "createdAt": "2026-03-06T10:00:00Z",
  "updatedAt": "2026-03-06T10:05:00Z"
}
```

### chat-history.json

```json
{
  "dashboardId": "default",
  "messages": [
    {
      "id": "msg-1",
      "role": "user",
      "content": "Show active users by department",
      "timestamp": "2026-03-06T10:00:00Z"
    },
    {
      "id": "msg-2",
      "role": "assistant",
      "content": "Here's a chart of active users...",
      "widget": { "type": "chart", "data": { ... } },
      "timestamp": "2026-03-06T10:00:02Z"
    }
  ]
}
```

## 6. Data Flow

### Widget creation (happy path)

```
User types in ChatSidebar
  → ChatKit sends message
  → POST /api/agent (streaming)
    → OpenAI Agents SDK receives message + system context
    → Agent has MCP tools auto-discovered from desktop-commander:
        - read_file, write_file, list_directory, etc.
    → Agent also has custom tools: save_dashboard
    → Model decides to call read_file to get content data
    → Agents SDK executes tool via MCP automatically
    → Model generates ChatKit widget definition
    → Agents SDK streams response back
  ← Stream: text chunks + widget definition
  → ChatKit renders widget preview inline in chat
  → DraggablePreview wraps it with dnd-kit drag handle

User drags preview onto grid
  → dnd-kit onDragEnd fires
  → If dropped on grid: dashboard-store.addWidget(activeTabId, widget)
  → If dropped on tab header: dashboard-store.addWidget(targetTabId, widget)
  → react-grid-layout renders the new widget
  → Zustand middleware triggers debounced save to dashboard.json
```

### Widget inline editing

```
User clicks Edit on a widget (edit mode active)
  → ui-store.setInlineEdit(widgetId)
  → InlineEditor opens below widget, pre-loaded with widget.chatContext
  → User sends message in inline chat
  → POST /api/agent (with widget context, not global chat context)
  → Agent streams updated widget definition
  → dashboard-store.updateWidget(tabId, widgetId, newConfig)
  → Widget re-renders in real time
  → On close: inline chat state discarded, widget.chatContext updated
```

## 7. API Route Design (OpenAI Agents SDK)

### Agent definitions — lib/agents.ts

```typescript
import { Agent } from '@openai/agents'
import { MCPServerStdio } from '@openai/agents/mcp'
import { saveDashboardTool } from './tools'

// MCP server for filesystem access (content + persistence)
const desktopCommander = new MCPServerStdio({
  command: 'npx',
  args: ['-y', '@anthropic/desktop-commander'],
  // MCP tools: read_file, write_file, list_directory, etc.
})

// Layout Agent — specialized sub-agent for dashboard composition
const layoutAgent = new Agent({
  name: 'Layout Agent',
  model: 'gpt-4o',
  instructions: `You are a Layout Agent. Given user context (roles, data sources),
    propose a complete dashboard layout with widgets and grid positions.
    Use the available MCP tools to discover content, then suggest widgets
    that visualize that content. Respect the 12-column grid system.`,
  mcpServers: [desktopCommander],
  tools: [saveDashboardTool],
})

// Main Agent — handles widget creation, iteration, and delegates to Layout Agent
export const mainAgent = new Agent({
  name: 'Dashboard Builder',
  model: 'gpt-4o',
  instructions: buildSystemPrompt,  // dynamic: includes dashboard state, user identity
  mcpServers: [desktopCommander],
  tools: [saveDashboardTool],
  handoffs: [layoutAgent],          // agent can hand off to Layout Agent
})
```

### API route — app/api/agent/route.ts

```typescript
import { Runner } from '@openai/agents'
import { mainAgent } from '@/lib/agents'

export async function POST(req: Request) {
  const { messages, context } = await req.json()

  // Inject dashboard context into agent instructions
  mainAgent.instructions = buildSystemPrompt(context)

  // Run with streaming
  const result = Runner.run(mainAgent, messages)

  // Stream response back to frontend
  return result.toReadableStream()
}
```

### Key advantages of OpenAI Agents SDK

- **MCP is first-class** — `MCPServerStdio` connects to `desktop-commander` directly, no manual client wiring. The agent's MCP tools are auto-discovered
- **Agent handoffs** — Main agent can delegate to Layout Agent seamlessly. The SDK manages the hand-off and returns to the main agent
- **Streaming built-in** — `Runner.run()` returns a streamable result, no extra SSE setup
- **Same ecosystem** — ChatKit frontend + Agents SDK backend = consistent tool/widget format

## 8. Key Component Design

### DashboardGrid + react-grid-layout

```typescript
// Simplified — key integration points
<ReactGridLayout
  cols={12}
  rowHeight={80}
  layout={currentTab.widgets.map(w => ({
    i: w.id,
    ...w.gridPosition
  }))}
  isDraggable={editMode}
  isResizable={editMode}
  onLayoutChange={(layout) => updateLayout(activeTabId, layout)}
  isDroppable={editMode}  // accepts dnd-kit drops
>
  {currentTab.widgets.map(widget => (
    <div key={widget.id}>
      <WidgetCard widget={widget} editMode={editMode} />
    </div>
  ))}
</ReactGridLayout>
```

### Chat-to-Grid drag (dnd-kit bridge)

The main challenge is bridging ChatKit's widget preview with react-grid-layout's drop system:

1. `DraggablePreview` in chat wraps the widget with `useDraggable` from dnd-kit
2. `DashboardGrid` has a `DndContext` + `useDroppable` on the grid area and on each tab header
3. On `onDragEnd`:
   - If droppedOn === grid area → calculate grid position from pointer coords, call `addWidget`
   - If droppedOn === tab header → call `addWidget(targetTabId, ...)` with default position

### ChatSidebar overlay

```typescript
// Positioned absolute over the grid, resizable width
<div
  className="fixed right-0 top-[header-height] bottom-0 z-50 bg-white shadow-xl"
  style={{ width: sidebarWidth }}
>
  <ResizeHandle onResize={setSidebarWidth} />
  <ChatProvider>
    {/* ChatKit chat interface */}
  </ChatProvider>
</div>
```

## 9. Undo Strategy

Minimal v1 implementation — undo only for widget removal:

```typescript
// On removeWidget:
undoStack.push({
  type: 'REMOVE_WIDGET',
  tabId,
  widget: removedWidget,  // full widget snapshot
  timestamp: Date.now()
})

// On undo:
const action = undoStack.pop()
if (action.type === 'REMOVE_WIDGET') {
  addWidget(action.tabId, action.widget)
}
```

Surface undo via a toast notification: "Widget removed. [Undo]" (auto-dismiss after 5s).

## 10. MCP Integration (via OpenAI Agents SDK)

MCP is handled natively by the Agents SDK — no manual client setup needed.

```typescript
// Declared once in lib/agents.ts, reused by all agents
const desktopCommander = new MCPServerStdio({
  command: 'npx',
  args: ['-y', '@anthropic/desktop-commander'],
})
```

The Agents SDK **auto-discovers** all MCP tools at startup and makes them available to the agent. No need to manually define `read_file`, `list_directory`, etc.

The agent uses MCP for two purposes:
1. **Content access** — reading files in `content/` to populate widgets with real data
2. **Persistence** — reading/writing `dashboard.json` and `chat-history.json`

## 11. Open Design Questions

- [NEEDS INPUT: ChatKit widget format — exact JSON structure for widget definitions. Depends on ChatKit API docs review]
- [NEEDS INPUT: How to handle widget data staleness — should widgets store a snapshot or re-query on load?]
- [NEEDS INPUT: react-grid-layout + dnd-kit integration — may need a custom drop handler since RGL has its own drag system. Prototype needed]

## References

- Functional spec: `requirements/functional_spec.md`
- react-grid-layout: https://github.com/react-grid-layout/react-grid-layout
- dnd-kit: https://dndkit.com/
- OpenAI Agents SDK: https://openai.github.io/openai-agents-js/
- Zustand: https://zustand.docs.pmnd.rs/
