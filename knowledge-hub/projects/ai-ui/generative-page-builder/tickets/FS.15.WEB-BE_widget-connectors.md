# FS.15.WEB-BE: Widget Connectors (Input/Output Streams)

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** XL

## Summary

Enable widgets to be connected via input/output streams, creating data pipelines on the dashboard. Each widget can expose typed input and output ports. Connections stream data between widgets in real time — e.g., a live transcriber feeds a summarizer, which feeds a RAG agent.

## Context (from existing material)

> "des widgets tools, genre un transcripteur live, des rags, un agent resumeur, un agent qui analyse le stream avec le rag, on peut les lier avec des connecteurs, stream, markdown, chaque widget peut avoir un connecteur input output, genre le transcripteur sur le resume le resume sur le rag et l'agent"

## Functional Spec

### Port System

Each widget type declares its ports:
- **Output ports**: data the widget produces (e.g., `text/stream`, `text/markdown`, `application/json`)
- **Input ports**: data the widget consumes (same MIME-like types)

Example widget port declarations:
| Widget | Inputs | Outputs |
|--------|--------|---------|
| Live Transcriber | `audio/stream` | `text/stream` |
| Summarizer Agent | `text/stream`, `text/markdown` | `text/markdown` |
| RAG Agent | `text/markdown` | `text/markdown`, `application/json` |
| Chart Widget | `application/json` | — |
| Markdown Viewer | `text/markdown` | — |

### Connection UX

- In edit mode, each widget shows port indicators (small dots on edges)
- Drag from an output port to an input port to create a connection
- Connections shown as curved lines between widgets on the grid
- Type checking: only compatible ports can connect (matching MIME types)
- A widget can have multiple connections (fan-out from output, fan-in to input)

### Data Flow

- When a source widget produces data, it pushes to all connected consumers
- Streaming: for `text/stream` types, data flows incrementally (SSE or WebSocket)
- Batch: for `application/json`, data sent on change
- Each connection has a small status indicator (active/idle/error)

### Tool Widgets

New widget category "Tools" with built-in connectable widgets:
- **Live Transcriber** — captures audio, produces text stream
- **RAG Agent** — queries a knowledge base, produces answers
- **Summarizer** — consumes text, produces summary
- **Analyzer** — consumes text + RAG context, produces insights

## Acceptance Criteria

- [ ] Widget type definition extended with `inputPorts` and `outputPorts`
- [ ] Port indicators visible on widget edges in edit mode
- [ ] Drag-to-connect between compatible ports
- [ ] Type validation prevents incompatible connections
- [ ] Connected widgets receive data from source widget output
- [ ] Streaming connections work for text/stream type
- [ ] Connection lines rendered on the grid canvas (SVG overlay)
- [ ] Connections persist across save/reload
- [ ] At least 2 tool widgets implemented as proof of concept

## Technical Notes

- Ports: extend `Widget` type with `inputPorts: Port[]` and `outputPorts: Port[]`
- Connection store: new Zustand slice for connections `{ id, fromWidgetId, fromPort, toWidgetId, toPort }`
- Data transport: `BroadcastChannel` for same-tab, SSE for cross-widget streaming
- SVG overlay: absolute-positioned SVG layer on top of the grid for connection lines
- Connection lines update position on widget drag/resize via layout change listener

## Dependencies

- FS.2 (dashboard grid)
- FS.7 (widget inline editing — for configuring connections)
- FS.4 (backend agent — for tool widgets that call AI)

## Out of Scope

- Visual flow editor (full node-based editor like n8n — this is lightweight grid connections)
- Cross-tab widget connections
- Connection branching logic (if/else routing)
