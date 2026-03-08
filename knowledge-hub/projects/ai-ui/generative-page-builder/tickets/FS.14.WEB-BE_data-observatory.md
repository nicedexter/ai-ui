# FS.14.WEB-BE: AI Data Observatory

**Parent:** Generative Page Builder
**Component:** WEB + BE
**Estimate:** XL

## Summary

An AI-driven data observability feature that scans a filesystem (or data source via MCP), analyzes its contents, and auto-generates a dashboard with metrics, charts, dataset detection, user activity, and AI insights. The agent produces a complete multi-widget layout from a single prompt.

## Context (from existing material)

> "dashboard automatique, description du contenu du filesystem, en quelques mots, resume du volume, poids par types [...] quelques charts autour du data, des users, quelques extraits d'images, video"

The existing material includes a complete example dashboard JSON, system prompts for the observatory agent, filesystem scan prompt, dataset discovery prompt, and widget generation prompt.

## Functional Spec

### Auto-Dashboard Generation

User prompts: "Analyze my data" or "Set up an AI Data Observatory"

The agent:
1. Calls an MCP tool or filesystem scanner to collect metadata
2. Runs analysis: storage stats, file type distribution, dataset detection, user activity
3. Generates a multi-widget dashboard layout with:
   - **System Overview** — metrics card (total files, storage, folders, growth)
   - **Storage Evolution** — line chart over time
   - **Data Composition** — pie chart by file type
   - **Largest Data Domains** — bar chart
   - **Top Data Producers** — ranked list
   - **Recent Data Events** — table
   - **Media Preview** — image/video gallery
   - **AI Insights** — insights card with anomalies and suggestions

### Agent Prompts

Three-stage prompt pipeline:
1. **Observatory prompt** — analyzes filesystem scan, produces structured analysis
2. **Dataset discovery prompt** — detects logical datasets from structural, naming, format, temporal, and user signals
3. **Widget prompt** — converts analysis into dashboard-ready widget JSON

### Dashboard Structure

```json
{
  "type": "dashboard",
  "title": "AI Data Observatory",
  "layout": "grid",
  "refreshable": true,
  "cards": [
    { "type": "metrics", ... },
    { "type": "chart", "chart": "line|pie|bar", ... },
    { "type": "list", ... },
    { "type": "table", ... },
    { "type": "gallery", ... },
    { "type": "insights", ... }
  ]
}
```

### Dataset Discovery

For each detected dataset:
- Name, description, estimated size, file count
- Primary folders and users involved
- Confidence score (0-1)
- Detection of: duplicates, fragmented datasets, orphan data

## Acceptance Criteria

- [ ] Agent can scan a configured data directory and produce metadata
- [ ] Single prompt generates a complete multi-widget dashboard
- [ ] Dashboard includes at minimum: metrics card, 2 charts, 1 list, 1 insights panel
- [ ] Widgets are placed on the grid with sensible layout (via Layout Agent)
- [ ] Dataset discovery identifies logical datasets with confidence scores
- [ ] AI insights include actionable suggestions (archive, merge, compress)
- [ ] Dashboard is refreshable — re-scan and update widgets
- [ ] Observatory prompt pipeline is configurable (system prompts stored as templates)

## Technical Notes

- Data source: filesystem scan via MCP tool, or direct `fs.readdir` for local dev
- Agent pipeline: chain 3 prompts (observatory → dataset discovery → widget generation)
- Widget types map to existing widget renderers; extend `WidgetContent` for gallery/insights
- The `AI Data Snapshot.widget` and `Folder overview.widget` in existing_material are reference implementations

## Dependencies

- FS.4 (backend agent)
- FS.11 (layout agent — for auto-placing generated widgets)
- FS.13 (widget library — observatory templates)

## Out of Scope

- Real-time filesystem monitoring / live updates
- S3/cloud storage scanning (v1 is local filesystem only)
- Data governance enforcement (detection only, no automated remediation)
