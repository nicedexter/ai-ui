# FS.10.WEB-BE: Persistence

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** M

## Summary

Persist dashboard state and chat history to JSON files on the filesystem via MCP. Dashboard state auto-saves on mutations; state is loaded on app startup.

## Functional Spec Reference

- Design: Section 4 (Persistence sync), Section 5 (JSON Schemas)
- Decisions: Persistence = JSON files via MCP

## Acceptance Criteria

- [ ] Dashboard state saved to `dashboard.json` on every mutation (debounced)
- [ ] Chat history saved to `chat-history.json` after each message exchange
- [ ] On app load: dashboard state restored from `dashboard.json` (if exists)
- [ ] On app load: chat history restored from `chat-history.json` (if exists)
- [ ] If no files exist (first run): default state created (one tab "Dashboard", empty)
- [ ] File writes go through the agent's MCP connection (desktop-commander)
- [ ] Debounce: writes happen at most once per second

## Technical Notes

- Zustand persist middleware with custom storage adapter that writes via `/api/persist` endpoint
- `/api/persist` endpoint: simple route that uses MCP `write_file` to save JSON
- Or: save_dashboard tool called by the agent as a side effect
- Load on startup: either SSR reads the file server-side, or client fetches on mount via a load endpoint
- JSON schemas defined in design doc Section 5

## Dependencies

- FS.4 (backend agent — MCP connection)
- FS.6 (widget creation — need widgets to persist)

## Out of Scope

- Conflict resolution (single user, single instance)
- Versioning or backup of dashboard files
