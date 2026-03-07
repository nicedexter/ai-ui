# Housekeeping

Audit and clean up any part of the repository to maintain consistency with hub conventions. Use this to tidy a project folder, review naming, check for missing documentation, or assess overall repo health.

## Inputs

Ask the user for:
- **Scope** -- What should be reviewed? (a specific project, a domain, a set of projects, the whole hub, etc.)
- **Concern** -- What prompted this? (something looks messy, inconsistency noticed, general health check, etc.)

## Steps

### 1. Load the conventions

Read `.ai/agents/general/knowledge_hub_manager_agent/skills/hub-conventions_v1.md` to have the full set of rules fresh.

If the scope involves meetings, also read `.ai/agents/general/knowledge_hub_manager_agent/skills/meeting-conventions_v1.md`.

### 2. Audit the scope

Scan the target area and check for:

**Structural issues:**
- Missing `README.md` in project folders
- Folders not following naming conventions (dates, lowercase, underscores/hyphens)
- Inconsistent ticket naming (not following `FS.N.COMPONENT_description.md` pattern)
- Incomplete spec pipeline (requirements exist but no ticket breakdown, etc.)
- Empty folders that serve no purpose

**Content issues:**
- Requirements or specs with [NEEDS INPUT] markers that may have been resolved
- Projects missing key stages (e.g., has tickets but no requirements doc)
- Validation plans that reference outdated ticket names
- Stale customer feedback that hasn't been processed

**Convention drift:**
- Mixed naming styles within a folder (hyphens vs. underscores, casing)
- Meeting notes not following the `YYYY-MM-DD_description` pattern
- Workspace folders using non-standard names
- AI resources (playbooks, skills, templates) missing `_vN` version suffix

**AGENT.md consistency:**
- Playbooks, skills, or templates on disk that are NOT listed in the Available Resources section of AGENT.md
- Entries in AGENT.md that reference files that no longer exist
- Routing table entries pointing to outdated versions

**Suggested improvements (note but don't change now):**
- Folder structure refinements that would improve navigation but require coordination (e.g., `projects/` organization)
- Opportunities to consolidate or merge related content

### 3. Present findings for discussion

Organize findings by severity:

**Must fix** -- things that break conventions or cause confusion:
- [list]

**Should fix** -- things that are inconsistent but not blocking:
- [list]

**Nice to have** -- improvements that would make things cleaner:
- [list]

**Structural suggestions** -- improvements to note for future (don't change now, traceability matters):
- [list]

**Checkpoint:** "Here's what I found. Let's go through each item -- which ones do you want to address?"

### 4. Discuss each fix

For each item the user wants to address, explain:
- What the issue is
- What the convention says
- What the fix would look like

> "This project folder is named `EPIC-003-Improve-PDF-filters` with mixed casing. Convention says lowercase with hyphens. I'd rename to `epic-003-improve-pdf-filters`. Sound right?"

**Checkpoint:** Get approval for each change before applying it.

### 5. Apply approved changes

Make only the changes the user has approved. After each batch:

> "Done. Here's what I changed: [list with file paths]. Want to review anything?"

### 6. Wrap up

> "Housekeeping complete. Here's what we addressed:
> - [change 1]
> - [change 2]
>
> The [scope] is now consistent with hub conventions. Anything else?"
