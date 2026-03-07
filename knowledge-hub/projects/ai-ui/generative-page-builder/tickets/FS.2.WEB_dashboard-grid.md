# FS.2.WEB: Dashboard Grid

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** L

## Summary

Implement the 12-column dashboard grid using react-grid-layout. Widgets can be repositioned and resized when edit mode is active. Includes WidgetCard shell, empty state, and view/edit mode toggle.

## Functional Spec Reference

- Functional spec: Section 3 (Dashboard Grid)
- REQ-6, REQ-7, REQ-8, REQ-9, REQ-10, REQ-13

## Acceptance Criteria

- [x] 12-column grid rendered using react-grid-layout
- [x] Widgets snap to grid positions
- [x] Default widget size: 4 cols x 2 rows, min 2x1, max 12x6
- [x] Widgets are draggable by header/title bar (edit mode only)
- [x] Widgets are resizable via bottom-right handle (edit mode only)
- [x] View mode hides all drag/resize handles
- [x] Empty state shows centered message when no widgets on active tab
- [x] Grid scrolls vertically when widgets exceed viewport
- [x] Widget content overflow is hidden
- [x] WidgetCard renders with header (title) + content area placeholder

## Technical Notes

- Use `ReactGridLayout` (not `Responsive` variant — single breakpoint for v1)
- `isDraggable` and `isResizable` controlled by `ui-store.editMode`
- `onLayoutChange` updates `dashboard-store.updateLayout()`
- WidgetCard should accept a `widget` prop and render a placeholder for now (real content comes in FS.6)

## Dependencies

- FS.1 (project scaffold, stores, types)

## Out of Scope

- Widget content rendering (FS.6)
- Drag from chat to grid (FS.6)
- Remove/duplicate/edit buttons (FS.8)
