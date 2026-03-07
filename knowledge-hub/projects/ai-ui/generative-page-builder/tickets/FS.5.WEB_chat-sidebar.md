# FS.5.WEB: Chat Sidebar

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** L

## Summary

Implement the ChatKit-powered chat sidebar as a resizable overlay panel on the right side. Connects to the `/api/agent` backend and renders messages with streaming support.

## Functional Spec Reference

- Functional spec: Section 2 (Chat Panel / Sidebar)
- Design: Section 8 (ChatSidebar overlay)
- REQ-1, REQ-2, REQ-3, REQ-4

## Acceptance Criteria

- [ ] Chat sidebar opens/closes via "Edit" button in header
- [ ] Sidebar overlays the grid (does not shrink it)
- [ ] Sidebar is resizable (drag left edge)
- [ ] ChatKit renders messages (text, widget previews, actions)
- [ ] Messages stream in real time from `/api/agent`
- [ ] User can send messages and see AI responses
- [ ] Chat conversation persists when switching tabs (global state)
- [ ] Edit button in header visually indicates active state

## Technical Notes

- Use OpenAI ChatKit for the chat UI
- Sidebar positioned `fixed right-0`, with `z-50` to overlay grid
- Sidebar width stored in `ui-store.sidebarWidth`
- Resize handle on left edge — simple drag implementation
- Chat state managed by ChatKit internally; Zustand only tracks UI state (open/closed, width)

## Dependencies

- FS.4 (backend agent — needed to send/receive messages)
- FS.1 (project scaffold, ui-store)

## Out of Scope

- Dragging widget previews from chat to grid (FS.6)
- Inline widget editing (FS.7)
