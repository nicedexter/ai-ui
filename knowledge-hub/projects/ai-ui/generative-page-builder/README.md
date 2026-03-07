# Generative Page Builder

**Ticket:** [TBD]
**Status:** Planning
**Type:** Feature

## Summary

An AI-driven generative page builder that lets users design dashboards by conversing with an AI agent. Users build pages composed of widgets on a grid layout, created and configured through a ChatKit-powered chat panel. The backend agent (Next.js API route) bridges the chat interface with AI models and data sources (filesystem, MCP, RAG).

## Scope

- Chat-driven widget creation and configuration
- Grid-based dashboard with drag-and-drop widget placement
- Multi-tab/page support
- Backend agent API route (model interaction + filesystem/MCP queries)
- Layout Agent for automated dashboard composition
- Widget library (preconfigured + custom)

## Components

- WEB (Next.js frontend — ChatKit, grid, tabs)
- BE (Next.js API route — agent, model proxy, filesystem/MCP bridge)

## Structure

```
requirements/         Requirements and functional specification
designs/              Technical designs and data models
tickets/              Implementation ticket breakdown (FS.N.COMPONENT)
vp/                   Validation/test plans
meetings-notes/       Project-specific meeting notes
```

## Links

- **Existing material:** `workspaces/manuel/existing_material/README.md`

## Status

| Stage | Status |
|-------|--------|
| Requirements | Complete (31 REQs) |
| Functional spec | Complete (7 sections, 18 decisions) |
| Design | Complete (architecture, components, JSON schemas, API) |
| Ticket breakdown | Complete (12 tickets) |
| Validation plan | Not started |
