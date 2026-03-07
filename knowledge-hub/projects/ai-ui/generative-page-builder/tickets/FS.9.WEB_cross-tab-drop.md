# FS.9.WEB: Cross-Tab Widget Drop

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** M

## Summary

Allow users to drag a widget preview from the chat sidebar and drop it on a tab header to place it on that tab (instead of the active tab).

## Functional Spec Reference

- Functional spec: Section 2 (drag onto tab header), Section 5 (tab interaction)
- REQ-5 (cross-tab drop)

## Acceptance Criteria

- [ ] Each tab header is a dnd-kit drop target
- [ ] When dragging a widget preview over a tab header, the tab shows a visual drop indicator
- [ ] Dropping on a tab header adds the widget to that tab (not the active tab)
- [ ] Widget is placed at the default position (first available slot) on the target tab
- [ ] If the target tab is not the active tab, the widget is still added (user stays on current tab)

## Technical Notes

- Tab headers need `useDroppable` from dnd-kit, each with a unique droppable ID
- In `onDragEnd`: check if `over.id` is a tab header → `addWidget(targetTabId, widget)` with default position
- Default position: scan the target tab's layout to find the first open 4x2 slot

## Dependencies

- FS.3 (tab management — tab headers exist)
- FS.6 (widget creation flow — draggable widget previews exist)

## Out of Scope

- Moving existing widgets between tabs (not in v1)
