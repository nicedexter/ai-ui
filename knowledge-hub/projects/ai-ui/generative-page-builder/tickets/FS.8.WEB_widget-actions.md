# FS.8.WEB: Widget Actions (Duplicate, Remove, Undo)

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** M

## Summary

Add action buttons to each widget card: duplicate and remove (with confirmation). Implement undo for widget removal via a toast notification.

## Functional Spec Reference

- Functional spec: Section 3 (Interactions)
- Design: Section 9 (Undo Strategy)
- REQ-11, REQ-29, REQ-30

## Acceptance Criteria

- [ ] Remove button ("X") visible on each widget in edit mode
- [ ] Remove shows confirmation dialog: "Remove this widget?"
- [ ] On confirm: widget removed from grid and undo toast shown
- [ ] Undo toast: "Widget removed. [Undo]" — auto-dismiss after 5s
- [ ] Clicking Undo restores the widget to its original position
- [ ] Duplicate button visible on each widget in edit mode
- [ ] Duplicate creates an independent copy at the next available grid position
- [ ] Duplicated widget has its own chatContext (deep copy)
- [ ] All action buttons hidden in view mode (edit off)

## Technical Notes

- Undo: push to `undoStack` in dashboard-store on remove, pop on undo
- Toast: simple component with timeout — can use Tailwind + state, no toast library needed
- Duplicate: generate new widget ID, deep clone config and chatContext, find next available position

## Dependencies

- FS.2 (dashboard grid, WidgetCard)

## Out of Scope

- Undo for other actions (only widget removal in v1)
- Keyboard shortcuts for actions
