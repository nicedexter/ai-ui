# Project Setup

Create a new project folder with the standard structure, ready for the spec pipeline.

## Inputs

Ask the user for:
- **Project name or ticket reference** -- [EPIC-ID], [TICKET-ID], or a descriptive slug
- **Domain** -- which domain does this belong to? (e.g., billing, visits, scheduling)
- **Type** -- feature, improvement, or bug fix (recorded in README metadata)
- **Brief description** -- one sentence on what this is about

## Steps

### 1. Determine the location

All work goes under `projects/{domain}/{feature-slug}/`.

Propose the path:

> "I'd create this at `projects/{domain}/{feature-slug}/`. Does that look right?"

**Checkpoint:** Confirm the path before creating anything.

### 2. Propose the structure

> "Here's the folder structure I'll create:
> ```
> slug/
>   README.md
>   requirements/
>     requirements.md
>     functional_spec.md   (empty, ready for spec-feature)
>   designs/
>   tickets/
>   vp/
>   meetings-notes/
> ```
>
> Want to adjust anything? For simpler tickets we can skip some folders."

Adapt based on complexity:
- Simple improvements might only need `requirements/` and `tickets/`
- Bugs might need just the root folder with a summary and ticket breakdown
- Large projects benefit from the full structure

**Checkpoint:** Get approval on the structure.

### 3. Create the folders and README

Use the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/project/project-readme_v1.md` for the README.

Pre-populate the README with:
- Project name and ticket reference
- Brief description
- Links to issue tracker (if known)
- Status: "In Progress" or "Planning"

### 4. Optionally seed requirements

Ask: *"Want to start drafting requirements now, or just set up the structure?"*

If yes, transition to the `spec-feature` playbook.

### 5. Confirm

> "Project folder created at `[path]`. Structure is ready for the spec pipeline. You can start with requirements when ready."
