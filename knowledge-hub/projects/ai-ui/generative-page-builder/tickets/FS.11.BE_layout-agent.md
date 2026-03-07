# FS.11.BE: Layout Agent

**Parent:** Generative Page Builder
**Component:** BE
**Estimate:** L

## Summary

Implement the Layout Agent as a sub-agent with handoff from the main agent. When a user asks to "set up my dashboard" or "suggest a layout", the main agent hands off to the Layout Agent, which discovers available content via MCP, proposes a set of widgets with positions, and places them on the grid.

## Functional Spec Reference

- Functional spec: Section 7 (Layout Agent)
- Design: Section 7 (Agent definitions)
- REQ-24, REQ-25, REQ-26

## Acceptance Criteria

- [ ] Layout Agent defined as a separate `Agent` with its own instructions
- [ ] Main agent can hand off to Layout Agent via Agents SDK handoff mechanism
- [ ] Layout Agent discovers available content by listing/reading files via MCP
- [ ] Layout Agent proposes widgets with grid positions (respecting 12-col, snap, size limits)
- [ ] Proposal shown in chat for user to accept/modify/reject
- [ ] On acceptance: widgets placed on the grid (potentially across multiple tabs)
- [ ] Layout Agent uses real data, not placeholder content

## Technical Notes

- Use `handoffs: [layoutAgent]` in main agent definition
- Layout Agent instructions should include: grid rules (12 cols, min/max sizes), available content patterns
- The Layout Agent outputs structured widget definitions — same format as regular widget creation
- Multiple widgets returned in one response: frontend processes them sequentially

## Dependencies

- FS.4 (backend agent — base agent setup and MCP)
- FS.6 (widget creation flow — widget placement logic)

## Out of Scope

- Layout templates or presets
- Learning from user preferences
