# FS.6.WEB-BE: Widget Creation Flow

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** XL

## Summary

The core feature: user describes a widget in chat, the agent generates a ChatKit widget preview, user drags it from the chat onto the dashboard grid. This ticket connects the chat sidebar, the agent, and the grid into the full creation flow.

## Functional Spec Reference

- Functional spec: Section 2 (Widget creation flow), Section 3 (Drag from chat)
- REQ-3, REQ-4, REQ-5

## Acceptance Criteria

- [ ] Agent responds with ChatKit widget previews inline in the chat
- [ ] Widget previews are wrapped with a dnd-kit drag handle (DraggablePreview)
- [ ] User can drag a widget preview from chat and drop it onto the grid
- [ ] Drop zone indicator appears on the grid during drag
- [ ] On drop: widget is added to the active tab at the calculated grid position
- [ ] Widget renders its ChatKit content on the grid (WidgetContent component)
- [ ] User can iterate: follow-up messages update the widget preview in-place
- [ ] Dashboard store is updated on widget placement

## Technical Notes

- This is the hardest integration point: ChatKit (chat) ↔ dnd-kit (drag) ↔ react-grid-layout (grid)
- `DraggablePreview`: wraps ChatKit widget preview with `useDraggable` from dnd-kit
- `DashboardGrid`: has `useDroppable` on the grid area
- `onDragEnd`: calculate grid position from pointer coordinates, convert to grid col/row, call `addWidget`
- react-grid-layout has its own internal drag system — may conflict with dnd-kit. Prototype the integration early. Options:
  - Use RGL's `isDroppable` + `onDrop` for external drops (preferred — RGL supports this natively)
  - Or use dnd-kit overlay + manual position calculation
- `WidgetContent`: renders the ChatKit widget definition stored in `widget.config.chatKitWidget`

## Dependencies

- FS.2 (dashboard grid)
- FS.5 (chat sidebar with ChatKit)

## Out of Scope

- Widget inline editing after placement (FS.7)
- Widget actions (duplicate, remove) — (FS.8)
- Cross-tab drop (FS.9)
