# Requirements

**Project:** Generative Page Builder
**Author:** Manuel Spuhler
**Date:** 2026-03-06
**Status:** Draft

## Context

Teams need flexible, personalized dashboards but building them traditionally requires frontend development effort for each layout and widget. This product lets users design dashboards conversationally — an AI agent creates, configures, and arranges widgets based on natural language prompts. Content comes from external sources (MCP servers, RAG agents, filesystem) making the dashboards dynamic and context-aware.

## User Need

Users want to build custom dashboard pages without writing code. They should be able to describe what they need in a chat, see widget previews inline, drag them onto a grid, and iterate on each widget's content and appearance through conversation. Power users should also be able to ask a Layout Agent to propose a complete dashboard layout based on their role or context.

## Requirements

### Functional Requirements

#### Chat Panel & Widget Creation

1. **REQ-1:** The system shall provide a chat sidebar (ChatKit-based) accessible via an "Edit" button, allowing users to converse with an AI agent.
2. **REQ-2:** The AI agent shall propose preconfigured widgets from a ChatKit widget library.
3. **REQ-3:** The AI agent shall generate fully dynamic custom widget previews inline in the chat based on user prompts. Widget types are not predefined — the agent determines the appropriate rendering based on the accessible content.
4. **REQ-4:** Users shall be able to iterate on a widget via follow-up messages (e.g., "Add a badge for the network policy type") and see the updated widget preview in real time.
5. **REQ-5:** Users shall be able to drag a widget preview from the chat panel and drop it onto the dashboard grid (including dropping on a tab header to place it on that tab).

#### Dashboard Grid

1. **REQ-6:** The main area shall be a grid layout (12-column system, auto-row sizing) where widgets are rendered.
2. **REQ-7:** Default widget size shall be 4 columns x 2 rows, resizable from 2x1 to 12x6.
3. **REQ-8:** Widgets shall snap to grid positions.
4. **REQ-9:** Users shall be able to reposition widgets by dragging their header/title bar.
5. **REQ-10:** Users shall be able to resize widgets via a bottom-right drag handle.
6. **REQ-11:** Each widget shall have a remove button (with confirmation) and an edit button.
7. **REQ-12:** The edit button on a widget shall open an inline chat beneath the widget, pre-loaded with the widget's context, allowing re-prompting and real-time updates.
8. **REQ-13:** When no widgets are placed, the grid shall show an empty state message: "Design a widget in the chat panel, or ask the Layout Agent to set up your dashboard."
9. **REQ-29:** Users shall be able to duplicate a widget (creating a copy on the same grid that can be independently edited).
10. **REQ-30:** Users shall be able to undo widget removal.

#### Multi-Tab Pages

1. **REQ-14:** The dashboard shall support multiple pages via a tab bar at the top of the grid area.
2. **REQ-15:** Default state: one tab named "Dashboard".
3. **REQ-16:** Users shall be able to add tabs ("+"), rename (double-click), reorder (drag), and delete tabs (right-click, with confirmation if tab has widgets).
4. **REQ-17:** The last remaining tab cannot be deleted.
5. **REQ-18:** Each tab shall have its own independent grid layout and widget set.
6. **REQ-19:** Switching tabs shall preserve the chat panel state (conversation continues across tabs). Widgets created via chat land on the currently active tab.
7. **REQ-31:** The application shall support a single dashboard per instance (no multi-dashboard management in v1).

#### Backend Agent

1. **REQ-20:** The system shall expose a Next.js API route (e.g., `/api/agent`) that serves as the backend for the chat interface.
2. **REQ-21:** The API route shall communicate with the AI model (OpenAI) to process user prompts and generate widget definitions.
3. **REQ-22:** The API route shall be able to query external data sources — filesystem, MCP servers, RAG agents — to populate widget content with real data. In v1, the primary data source is `desktop-commander` MCP accessing content at `/Users/guspuhle/workdir/ai-ui/knowledge-hub/workspaces/manuel/content`.
4. **REQ-23:** The agent shall pass user context as system context to the AI model. User identity is provided via a prompt question at startup (no external auth system in v1).

#### Layout Agent

1. **REQ-24:** A Layout Agent, reachable via the same chat interface, shall propose complete dashboard layouts based on user context.
2. **REQ-25:** The Layout Agent shall be implemented as ChatKit tools within the same workflow (no separate protocol).
3. **REQ-26:** The Layout Agent shall analyze user context (roles, permissions) to suggest relevant widgets and arrangements.

#### Header & Navigation

1. **REQ-27:** The application shall have a header with the current page title, open page tabs, and a "New Page" button.
2. **REQ-28:** An "Edit" button in the header shall toggle the chat sidebar open/closed.

### Non-Functional Requirements

- **Tech stack:** Next.js (frontend + API routes), OpenAI ChatKit, pnpm, TypeScript
- **Performance:** Widget previews should render in real time during chat interaction
- **Extensibility:** Widget content sourced via MCP/agents should be pluggable (new data sources without frontend changes)

## Scope

### In Scope

- Chat-driven widget creation and iteration
- Grid-based dashboard with drag, drop, resize, reposition
- Multi-tab page management
- Backend agent API route (model + filesystem/MCP)
- Layout Agent for automated dashboard proposals
- Preconfigured widget library + custom widget generation

### Out of Scope

- External authentication/authorization system (user identity is prompt-based in v1)
- Mobile-specific layout or responsive design
- Widget marketplace or sharing between users
- Multi-dashboard management (single dashboard in v1)
- Export / sharing of dashboards (planned for later)
- Concurrent multi-user editing
- Keyboard shortcuts (planned for later)

## Assumptions

- OpenAI ChatKit provides the widget rendering and action primitives needed
- MCP servers or equivalent are available to supply real data for widgets
- The application runs as a standalone Next.js app

## Decisions

- **Persistence:** JSON files on filesystem via `desktop-commander` MCP (`dashboard.json`, `chat-history.json`). No database in v1
- **Data source (v1):** `desktop-commander` MCP accessing `workspaces/manuel/content`
- **Widget types:** Fully dynamic — the AI determines rendering based on content
- **User identity:** Prompt-based (asked at startup)
- **Dashboard scope:** Single dashboard per instance
- **Edit mode scope:** Affects the entire dashboard (all tabs)
- **Chat architecture:** Global sidebar chat for widget creation; once placed, widget editing uses a local inline chat (separate from the global conversation)
- **Streaming:** API responses use streaming (SSE)
- **Grid overflow:** Vertical scroll when widgets exceed viewport
- **Widget overflow:** Content uses `overflow: hidden`
- **Chat sidebar:** Resizable, overlays the grid (does not shrink the grid)
- **Tab names:** Truncated when too long
- **Cross-tab drop:** Users can drag a widget onto a tab header to place it on that tab
- **Widget duplication:** Supported
- **Undo:** Supported for widget removal

## Open Questions

- [NEEDS INPUT: JSON file structure — exact schema for `dashboard.json` and `chat-history.json`]
- [NEEDS INPUT: Should widget data auto-refresh? At what interval?]
- [NEEDS INPUT: Max widgets per tab / max tabs per dashboard — any limits?]
- [NEEDS INPUT: Should chat history persist across browser sessions?]

## References

- Existing material: `workspaces/manuel/existing_material/README.md`
- ChatKit docs: [https://developers.openai.com/api/docs/guides/chatkit/](https://developers.openai.com/api/docs/guides/chatkit/)
- ChatKit widgets: [https://developers.openai.com/api/docs/guides/chatkit-widgets](https://developers.openai.com/api/docs/guides/chatkit-widgets)
- ChatKit actions: [https://developers.openai.com/api/docs/guides/chatkit-actions](https://developers.openai.com/api/docs/guides/chatkit-actions)

