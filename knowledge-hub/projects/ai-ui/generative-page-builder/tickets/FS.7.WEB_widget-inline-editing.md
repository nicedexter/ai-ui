# FS.7.WEB: Widget Inline Editing

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** L

## Summary

Each placed widget has an edit button (visible in edit mode) that opens a mini chat panel directly below it. This local chat is pre-loaded with the widget's creation context and allows the user to modify the widget in real time.

## Functional Spec Reference

- Functional spec: Section 4 (Widget Inline Editing)
- REQ-11, REQ-12

## Acceptance Criteria

- [ ] Edit button visible on each widget in edit mode
- [ ] Clicking edit opens InlineEditor below the widget
- [ ] InlineEditor is a mini chat pre-loaded with `widget.chatContext`
- [ ] User can send messages to modify the widget (content, display, styling)
- [ ] Widget updates in real time as the agent responds
- [ ] Only one InlineEditor open at a time (opening a new one closes the previous)
- [ ] Closing the InlineEditor preserves changes (widget.chatContext updated)
- [ ] The inline chat is local — independent from the global sidebar chat
- [ ] InlineEditor sends requests to `/api/agent` with widget context (not global chat)

## Technical Notes

- InlineEditor is a simplified ChatKit instance scoped to one widget
- Messages go to the same `/api/agent` but with `widget.chatContext` as the message history
- On close: update `widget.chatContext` in dashboard-store with the new messages
- `ui-store.inlineEditWidgetId` controls which widget is being edited
- The InlineEditor may need to expand the widget's grid row height temporarily

## Dependencies

- FS.6 (widget creation flow — widgets must exist on grid first)

## Out of Scope

- Global chat behavior (FS.5)
- Persistence of inline chat across sessions (depends on open question)
