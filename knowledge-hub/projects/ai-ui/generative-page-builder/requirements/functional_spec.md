# Functional Specification

**Project:** Generative Page Builder
**Author:** Manuel Spuhler
**Date:** 2026-03-06
**Status:** Draft

## Overview

This spec describes the system behavior for the Generative Page Builder — an AI-driven dashboard where users create, configure, and arrange widgets via a conversational chat interface. It covers six feature areas: header/navigation, chat panel, dashboard grid, multi-tab pages, backend agent, and Layout Agent.

## System Behavior

### 1. Header & Navigation

**Current behavior:** N/A (new product)

**New behavior:** A persistent top bar provides page-level navigation and controls.

**Details:**
- Left: Application logo/title
- Center: Tab bar for open pages (see Section 5)
- Right: "New Page" button and "Edit" toggle button
- The "Edit" button toggles the chat sidebar. When active, the button is visually highlighted and widgets on the **entire dashboard** (all tabs) show edit/delete controls
- When "Edit" is inactive, the dashboard is in view-only mode (no drag handles, no remove buttons)

### 2. Chat Panel (Sidebar)

**Current behavior:** N/A

**New behavior:** A right-side panel powered by OpenAI ChatKit serves as the primary interface for creating and configuring widgets.

**Details:**
- Opens when user clicks "Edit" in the header
- Implemented using ChatKit (https://developers.openai.com/api/docs/guides/chatkit/)
- The chat conversation persists while switching between tabs (REQ-19)
- The agent can respond with:
  - Text messages (explanations, questions, suggestions)
  - Widget previews rendered inline in the chat (ChatKit widgets)
  - Action buttons (ChatKit actions)

**Widget creation flow:**
1. User describes a widget in natural language (e.g., "Show me a chart of active users by department")
2. The AI agent processes the request via the backend API route
3. The agent queries relevant data sources (MCP, filesystem, RAG) to understand available data
4. The AI responds with a ChatKit widget preview inline in the chat
5. User can iterate: send follow-up messages to refine the widget (e.g., "Add a badge for the network policy type") — the preview updates in-place
6. User drags the widget preview from the chat and drops it onto the grid (or onto a tab header to place it on that tab)

**Widget types:**
- Fully dynamic — there is no fixed set of widget types. The AI determines the appropriate rendering (chart, table, metric card, text, etc.) based on the accessible content and user request

**Preconfigured widgets:**
- The agent can also propose widgets from a preconfigured library (ChatKit widgets/actions)
- These are presented as selectable options in the chat when relevant

### 3. Dashboard Grid

**Current behavior:** N/A

**New behavior:** The main content area is a 12-column grid where placed widgets are rendered. Users can position and resize widgets freely.

**Details:**
- Grid system: 12 columns, auto-row sizing
- Default widget size: 4 columns x 2 rows
- Minimum widget size: 2 columns x 1 row
- Maximum widget size: 12 columns x 6 rows
- Widgets snap to grid positions (no free-floating placement)
- Grid scrolls vertically when widgets exceed the viewport height
- Widget content that exceeds its bounds uses `overflow: hidden`

**Interactions (when Edit mode is active):**
- **Drag from chat:** When dragging a widget preview from the chat panel, a drop-zone indicator appears on the grid showing where the widget will land. Dropping on a tab header places the widget on that tab
- **Duplicate:** Each widget has a "Duplicate" action that creates an independent copy on the same grid
- **Reposition:** Drag an existing widget by its header/title bar to move it to a new grid position
- **Resize:** Drag handle on the bottom-right corner of each widget
- **Remove:** "X" button in widget header, with confirmation dialog ("Remove this widget?"). Removal can be undone
- **Edit:** Edit button in widget header opens an inline chat beneath the widget. This chat is pre-loaded with the widget's creation context, allowing the user to re-prompt and see real-time updates to the widget above

**View mode (Edit off):**
- No drag handles, resize handles, or remove/edit buttons visible
- Widgets render their content normally
- Grid is non-interactive (read-only layout)

**Empty state:**
- When no widgets are placed, show centered message: "Design a widget in the chat panel, or ask the Layout Agent to set up your dashboard."

### 4. Widget Inline Editing

**Current behavior:** N/A

**New behavior:** Each widget can be edited in-place through an inline chat that appears beneath it.

**Details:**
- Triggered by the "Edit" button on a widget (visible in Edit mode)
- Opens a mini chat panel directly below the widget
- The chat is pre-loaded with the widget's creation history / configuration context
- User can modify: content, data source, display options, layout, styling
- Changes apply to the widget in real time as the agent processes the request
- Closing the inline chat preserves all changes made
- Only one widget can be in inline-edit mode at a time (opening a new one closes the previous)
- The inline edit chat is **local** to the widget — it is independent from the global sidebar chat. Once a widget is placed on the grid, the sidebar chat is "done" with it; further edits happen through the inline chat only

### 5. Multi-Tab Pages

**Current behavior:** N/A

**New behavior:** The dashboard supports multiple pages via a tab bar.

**Details:**
- Tab bar located at the top of the grid area (inside the header area)
- Default state: one tab named "Dashboard"
- **Add tab:** "+" button creates a new tab with an auto-generated name ("Page 2", "Page 3", ...)
- **Rename tab:** Double-click the tab name to edit inline
- **Reorder tabs:** Drag tabs left/right to reorder
- **Delete tab:** Right-click tab -> "Delete" option. If the tab contains widgets, show confirmation dialog. The last remaining tab cannot be deleted
- Each tab maintains its own independent grid layout and widget set
- Switching tabs does NOT reset the chat panel — the conversation is global, not per-tab. Widgets created via the sidebar chat land on the **currently active tab**
- The Layout Agent can create widgets across multiple tabs in a single operation

### 6. Backend Agent (API Route)

**Current behavior:** N/A

**New behavior:** A Next.js API route acts as the server-side agent, bridging the ChatKit frontend with the AI model and external data sources.

**Details:**
- **Endpoint:** `/api/agent` (Next.js route handler)
- **Responsibilities:**
  - Receive chat messages from the ChatKit frontend
  - Forward prompts to the AI model (OpenAI) with appropriate system context
  - Execute tool calls: query filesystem via `desktop-commander` MCP, other MCP servers, RAG agents to fetch real data
  - Return **streaming** responses (SSE) with text, widget definitions, and/or tool calls to the frontend
  - Maintain conversation context server-side
  - Persist dashboard state to JSON files on filesystem via MCP (`dashboard.json`, `chat-history.json`)

**v1 data source:**
- `desktop-commander` MCP server accessing `/Users/guspuhle/workdir/ai-ui/knowledge-hub/workspaces/manuel/content`

**System context passed to the model:**
- User identity (collected via prompt at startup — no external auth in v1)
- Current workspace/dashboard state (active tab, existing widgets)
- Available data sources and their schemas (MCP server capabilities)

**Tool execution:**
- The agent uses the Agentic framework (server-side Next.js) to define and execute tools
- Tools include: filesystem queries, MCP server calls, data transformation
- Tool results are used by the model to generate widget content with real data

**Response format:**
- The API streams ChatKit-compatible response objects (SSE)
- Widget definitions include: type, data, configuration, display options
- Widget types are fully dynamic — the model decides what to render based on the content
- The frontend renders these using ChatKit's widget rendering system

### 7. Layout Agent

**Current behavior:** N/A

**New behavior:** A specialized capability within the same agent that can propose and build complete dashboard layouts.

**Details:**
- Not a separate service — implemented as ChatKit tools within the same agent workflow
- Activated by user prompts like "Set up my dashboard" or "Suggest a layout for an admin"

**Flow:**
1. User requests a layout via chat
2. The agent analyzes user context (roles, permissions, workspace memberships) from system context
3. The agent calls ChatKit tools to propose a set of widgets with grid positions
4. The proposal is shown in the chat as a preview or description
5. User can accept, modify, or reject the proposal
6. On acceptance, widgets are placed on the grid (potentially across multiple tabs)

**Constraints:**
- The Layout Agent respects the same grid rules (12-column, snap, size limits)
- Proposed widgets use real data from available sources (not placeholder data)

## Data Model

| Entity | Fields | Description |
|--------|--------|-------------|
| Dashboard | id, name, tabs[], createdAt, updatedAt | Top-level container |
| Tab | id, name, order, widgets[] | A page within the dashboard |
| Widget | id, type, config, data, gridPosition (col, row, width, height), chatContext | A single widget on the grid |
| ChatSession | id, messages[], dashboardId | The conversation state |

**Persistence:** JSON files on filesystem via `desktop-commander` MCP. Single dashboard per instance.

```
workspaces/manuel/
  content/            # data accessible to widgets
  dashboard.json      # dashboard state (tabs, widgets, positions, configs)
  chat-history.json   # global sidebar conversation
```

## API Changes

### POST /api/agent

- **Method:** POST
- **Path:** `/api/agent`
- **Request:**
  ```json
  {
    "messages": [...],
    "context": {
      "dashboardId": "string",
      "activeTabId": "string",
      "userRoles": ["string"],
      "availableSources": ["string"]
    }
  }
  ```
- **Response:** Streaming (SSE) ChatKit-compatible response with text, widget definitions, and/or tool calls

## UI Changes

### Web (Next.js)

- **Header:** New component with logo, tab bar, "New Page" button, "Edit" toggle
- **Chat sidebar:** ChatKit integration, right-side panel, resizable, overlays the grid (does not shrink it)
- **Dashboard grid:** 12-column grid with drag-drop, resize, snap
- **Widget cards:** Rendered ChatKit widgets with edit/remove controls
- **Inline widget editor:** Mini chat panel below widget
- **Tab bar:** Draggable, renameable tabs with add/delete

### Mobile

- Out of scope for v1

## Business Rules

1. A widget must be created through the chat (no manual/code-based widget creation in v1)
2. Widget content is sourced from external data — the AI agent does not fabricate data
3. The Layout Agent's proposals must use available data sources, not mock data
4. Only one inline widget editor can be open at a time
5. Single dashboard per instance (no multi-dashboard management in v1)
6. Widget types are fully dynamic — determined by the AI based on content, not a fixed set

## Error Handling

| Scenario | Expected Behavior |
|----------|-------------------|
| AI model unavailable | Show error message in chat: "The AI agent is temporarily unavailable. Please try again." |
| MCP/data source unreachable | Agent informs user in chat which source is unavailable; offers to create widget with available sources |
| Widget drag fails (invalid position) | Widget snaps back to original position; drop zone indicator shows invalid state |
| Tab delete with widgets | Confirmation dialog: "This tab contains N widgets. Delete anyway?" |
| Chat message fails to send | Retry button in chat; message marked as failed |

## Migration / Backward Compatibility

N/A — new product, no migration needed.

## Decisions Log

| # | Decision | Resolution |
|---|----------|------------|
| 1 | Persistence | JSON files on filesystem via MCP (no DB in v1) |
| 2 | Data source (v1) | `desktop-commander` MCP -> `workspaces/manuel/content` |
| 3 | Widget types | Fully dynamic (AI decides rendering) |
| 4 | User identity | Prompt-based at startup |
| 5 | Dashboard scope | Single dashboard per instance |
| 6 | Edit mode scope | Entire dashboard (all tabs) |
| 7 | Chat architecture | Global sidebar for creation; local inline chat for editing placed widgets |
| 8 | Widget placement | Lands on active tab; can also drop on tab header |
| 9 | Streaming | SSE for API responses |
| 10 | Grid overflow | Vertical scroll |
| 11 | Widget content overflow | `overflow: hidden` |
| 12 | Chat sidebar | Resizable, overlays grid |
| 13 | Tab name overflow | Truncation |
| 14 | Widget duplication | Supported |
| 15 | Undo | Supported for widget removal |
| 16 | Concurrent editing | Out of scope (v1) |
| 17 | Export / sharing | Planned for later |
| 18 | Keyboard shortcuts | Planned for later |

## Open Questions

- [NEEDS INPUT: JSON file structure — exact schema for `dashboard.json` and `chat-history.json`]
- [NEEDS INPUT: Should widget data auto-refresh? At what interval?]
- [NEEDS INPUT: Max widgets per tab / max tabs per dashboard?]
- [NEEDS INPUT: Should chat history persist across browser sessions?]

## References

- Requirements: `requirements/requirements.md`
- Existing material: `workspaces/manuel/existing_material/README.md`
- ChatKit: https://developers.openai.com/api/docs/guides/chatkit/
