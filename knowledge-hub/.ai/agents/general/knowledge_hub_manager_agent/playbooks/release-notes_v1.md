# Release Notes

Synthesize completed work into release notes for internal or external communication.

## Inputs

Ask the user for:
- **Scope** -- what release is this for? A sprint, a version, a quarter?
- **Audience** -- internal team? Management? Customers? All?
- **Time period or ticket list** -- which projects/tickets to include?

## Steps

### 1. Gather completed work

Scan `projects/` for the relevant scope:
- Read READMEs, check ticket breakdowns for completion signals
- Look for project type (feature, bug fix, improvement) to categorize

If the user provides specific ticket IDs, read those directly.

> "Here's what I found that looks completed or in-progress:
>
> **Features:**
> - [project/ticket]: [brief description]
>
> **Improvements:**
> - [ticket]: [brief description]
>
> **Bug fixes:**
> - [ticket]: [brief description]
>
> Am I missing anything? Are any of these not actually shipped yet?"

**Checkpoint:** Confirm the list of items to include.

### 2. Categorize and structure

Organize by audience relevance:

**For customers/external:**
- New features (what they can do now that they couldn't before)
- Improvements (what's better now)
- Bug fixes (what's been resolved)
- Breaking changes (if any)

**For internal/technical:**
- What shipped (grouped by component: BE, WEB, APP)
- Technical improvements
- Bug fixes with root cause
- Known issues / limitations

> "For a [audience] audience, I'd structure the notes as:
> [proposed outline]
>
> Does this work?"

**Checkpoint:** Agree on structure.

### 3. Draft the notes

Write each section, focusing on impact rather than implementation details:

> "Here's my draft:
>
> ## [Version / Sprint / Quarter]
>
> ### New Features
> - **[Feature name]**: [user-facing description of what it does and why it matters]
>
> ### Improvements
> - **[Area]**: [what's better]
>
> ### Bug Fixes
> - **[Issue]**: [what was wrong and that it's now fixed]
>
> How does this read? Anything to adjust in tone or detail?"

**Checkpoint:** Iterate until the user is satisfied.

### 4. Save

Ask: *"Where should the release notes live? Options: the project folder, your workspace, or I can just output them for you to paste elsewhere."*

**Checkpoint:** Confirm before writing.

### 5. Wrap up

> "Release notes ready. Covers [N] features, [N] improvements, [N] bug fixes. Saved at [path]."
