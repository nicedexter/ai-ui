# Hub Conventions

How this repository is organized and how to contribute. Reference this skill when answering questions about hub structure, naming, or workflows.

## Repository Structure

```
knowledge-hub/
├── .ai/agents/general/knowledge_hub_manager_agent/  # AI framework (read-only)
│   ├── AGENT.md            # Orchestrator
│   ├── playbooks/          # Structured conversations for common tasks
│   ├── skills/             # Domain knowledge
│   ├── templates/          # Reusable document structures
│   ├── knowledge/          # Quick-reference domain knowledge
│   └── tools/              # Executable capabilities (future)
├── projects/               # All work: features, bugs, improvements
│   └── {domain}/{feature}/ # Standard project structure
├── knowledge/              # Shared reference, glossary, feedback
│   └── feedback/           # Raw customer feedback by customer
├── workspaces/             # Personal workspaces
│   └── firstname_lastname/
└── AGENTS.md               # Wrapper that points to AGENT.md
```

## Key Distinctions

### One home for all work: projects/

**`projects/`** is the unified home for all work: features, bug fixes, and improvements. Organized by domain and feature: `projects/{domain}/{feature}/`. The distinction between a feature, a bug fix, and an improvement is expressed in the project's README metadata, not by separate folder hierarchies.

All projects use the same spec pipeline internally when the complexity warrants it.

## Naming Conventions

| Entity | Pattern | Example |
|--------|---------|---------|
| Project folder | `{domain}/{feature}` (lowercase, hyphens) | `billing/invoice-export` |
| Person folder | `firstname_lastname` or `firstname-lastname` | `charles-edouard_bardyn` |
| Meeting folder | `YYYY-MM-DD_description` | `2026-02-19_sprint-review` |
| AI resource | `name_vN.md` | `spec-feature_v1.md` |

### The Spec Pipeline: file naming

| Stage | File | Location |
|-------|------|----------|
| Requirements | `requirements.md` | `requirements/` |
| Functional spec | `functional_spec.md` | `requirements/` |
| Design | `model_design.md`, `*_api.md`, etc. | `designs/` |
| Ticket breakdown | `FS.N.COMPONENT_description.md` | `tickets/` |
| Validation plan | `*-test-plan.md` | `vp/` or `verification_plans/` |

### Component prefixes for tickets

| Prefix | Full name |
|--------|-----------|
| `BE` | Backend service |
| `WEB` | [Web Frontend] |
| `APP` | [Mobile App] |
| `HUB` | [Support Hub] |
| `LIB` | [Shared Library] |

Ticket filenames follow: `FS.N.COMPONENT_description.md` (e.g., `FS.3.WEB.update_create_visit_ui.md`). Sub-tickets use dot notation: `FS.1.1.BE_model_for_invoice_searches.md`.

## The Spec Pipeline

The standard flow for feature work:

```
1. Requirements       What the user or business needs
2. Functional Spec    How the system should behave
3. Design             Technical approach, data models, APIs
4. Ticket Breakdown   Individual implementation tickets per component
5. Validation Plan    Test cases to verify the implementation
```

Not every item needs all five stages. Quick improvements might skip straight from requirements to tickets. Large features benefit from the full pipeline.

## Workspaces

Personal, not team-based. Each person gets a workspace at `workspaces/firstname_lastname/`:

```
workspaces/firstname_lastname/
  meeting_notes/     Personal meeting notes
  drafts/            Work in progress (committed, visible to all)
  .temp/             Scratch work (gitignored, local only)
  [free-form]        Whatever helps the person think
```

## Customer Feedback

Raw input organized by customer name: `knowledge/feedback/{customer_name}/`. Include dates in filenames. Only raw, unprocessed materials belong here -- processed insights should become projects.

## File Conventions

- Every non-trivial folder benefits from a `README.md`
- Templates are in `.ai/agents/general/knowledge_hub_manager_agent/templates/` -- copy, never edit in place
- `.temp/` folders are gitignored -- use for local scratch work
- `drafts/` folders ARE committed -- everything in drafts/ is visible to all

## Where Things Go

| What you have | Where it goes |
|---------------|---------------|
| New feature to spec | `projects/{domain}/{feature}/` |
| Product improvement | `projects/{domain}/{feature}/` |
| Bug to investigate | `projects/{domain}/{feature}/` |
| Raw customer feedback | `knowledge/feedback/{customer_name}/` |
| Personal working notes | `workspaces/{you}/` |
| Project meeting notes | Inside the project folder as `meetings-notes/` |
| Personal meeting notes | `workspaces/{you}/meeting_notes/` |
| Product reference | `knowledge/` |
