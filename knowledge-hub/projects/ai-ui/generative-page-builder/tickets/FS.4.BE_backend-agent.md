# FS.4.BE: Backend Agent API Route

**Parent:** Generative Page Builder
**Component:** BE
**Estimate:** L

## Summary

Implement the `/api/agent` Next.js route using OpenAI Agents SDK. The agent connects to desktop-commander MCP for filesystem access and streams responses back to the frontend.

## Functional Spec Reference

- Functional spec: Section 6 (Backend Agent)
- Design: Section 7 (API Route Design), Section 10 (MCP Integration)
- REQ-20, REQ-21, REQ-22, REQ-23

## Acceptance Criteria

- [ ] `POST /api/agent` route handler exists and accepts `{ messages, context }`
- [ ] Main agent defined using OpenAI Agents SDK with `MCPServerStdio` for desktop-commander
- [ ] Agent can read files from `workspaces/manuel/content` via MCP tools
- [ ] Agent can list directory contents via MCP tools
- [ ] Streaming response returned to client
- [ ] System prompt includes dashboard context (active tab, existing widgets)
- [ ] Custom `save_dashboard` tool writes to `dashboard.json` via MCP
- [ ] Error handling: returns appropriate error if model or MCP unavailable

## Technical Notes

- Use `@openai/agents` — `Agent`, `Runner`, `MCPServerStdio`
- MCP tools are auto-discovered from desktop-commander
- System prompt is dynamic — built from the `context` object in the request
- Streaming: use `Runner.run()` and return the readable stream
- Start with `gpt-4o` model

## Dependencies

- FS.1 (project scaffold, types)

## Out of Scope

- Layout Agent handoff (FS.11)
- ChatKit widget format (handled by FS.6 integration)
- Frontend chat UI (FS.5)
