# FS.3.WEB: Tab Management

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** M

## Summary

Implement the multi-tab system: TabBar component with add, rename, reorder, and delete functionality. Each tab has its own independent grid layout.

## Functional Spec Reference

- Functional spec: Section 5 (Multi-Tab Pages)
- REQ-14, REQ-15, REQ-16, REQ-17, REQ-18, REQ-31

## Acceptance Criteria

- [x] Tab bar rendered in header area
- [x] Default state: one tab named "Dashboard"
- [x] "+" button adds a new tab with auto-generated name ("Page 2", "Page 3", ...)
- [x] Double-click tab name to rename inline
- [x] Drag tabs to reorder
- [x] Right-click tab shows "Delete" option
- [x] Delete confirmation if tab has widgets
- [x] Last remaining tab cannot be deleted
- [x] Switching tabs shows that tab's grid layout
- [x] Long tab names are truncated
- [x] Active tab is visually highlighted

## Technical Notes

- Tab reordering can use dnd-kit (sortable) or native drag — dnd-kit keeps it consistent with the rest of the app
- Tab state lives in `dashboard-store` (tabs array, activeTabId)
- Right-click context menu: use a simple custom dropdown, no library needed

## Dependencies

- FS.1 (project scaffold, stores)

## Out of Scope

- Cross-tab widget drop (FS.9)
- Chat panel interaction with tabs (FS.5)
