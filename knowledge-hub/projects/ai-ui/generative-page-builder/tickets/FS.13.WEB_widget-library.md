# FS.13.WEB: Widget Library

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** L

## Summary

Replace the separate "Library" tab with an inline interactive widget catalog rendered inside the chat sidebar. The agent proposes pre-configured widgets from a registry of templates, samples, and themed pages. Users can browse, filter, and drag widgets onto the dashboard.

## Context (from existing material)

> "a droite, un seul bouton layout, qui active le mode, et le chat. le chat propose des actions, quelques widgets preview avec un lien sur une commande pour generer le widget library. On enleve le tab library, et on le remplace par un inline widget interactif."

## Functional Spec

### Widget Registry

- Central registry of widget templates stored as JSON definitions (see `existing_material/*.widget` format)
- Each template includes: name, JSON schema, default state, preview JSON, encoded view
- Templates organized by category: metrics, charts, tables, lists, galleries, forms, tools, insights

### Browsing Experience

- Chat agent can render a filterable widget catalog inline as a ChatKit-style card
- Filter by category (metrics, charts, tools, etc.), search by name/description
- Each catalog entry shows: icon, name, short description, "Add" action
- Clicking "Add" or dragging the preview inserts the widget onto the active grid

### Widget Preview

- Each library widget rendered as a draggable preview card in the chat (reuses `DraggablePreview`)
- Preview shows the widget's `outputJsonPreview` rendered as a compact card
- Drag handle on the preview for dropping onto grid

### Widget Prompt

- Each widget template includes an `initialPrompt` — a guided prompt shown when the widget is first placed
- The prompt asks the user to define internal properties (data source, title, filters, etc.)
- The inline editor opens automatically after drop with the initial prompt pre-filled

## Acceptance Criteria

- [ ] Widget registry loaded from JSON files in a configurable directory
- [ ] Chat agent can list available widgets when user asks ("show me widgets", "what widgets are available")
- [ ] Catalog rendered inline in chat with filter/search
- [ ] Each widget preview is draggable onto the dashboard grid
- [ ] Dropped library widget opens inline editor with initial prompt
- [ ] At least 3 built-in templates: "AI Data Snapshot", "Folder Overview", "Send Email" (from existing material)
- [ ] Categories displayed as filterable badges

## Technical Notes

- Widget definitions: extend the `.widget` JSON format already in `existing_material/`
- Registry: load at startup from `knowledge-hub/workspaces/{user}/existing_material/` or a shared `widgets/` directory
- API route: `GET /api/widgets` returns available templates
- Reuse `DraggablePreview` component for drag-to-grid

## Dependencies

- FS.5 (chat sidebar)
- FS.6 (widget creation flow)
- FS.2 (dashboard grid drop handling)

## Out of Scope

- Widget marketplace / sharing across users (future)
- Widget versioning
