# Quarterly Planning

Review the current state of work and help plan the next quarter. Identify what shipped, what's in flight, and what's next.

## Inputs

Ask the user for:
- **Which quarter** -- reviewing the current quarter? Planning the next one?
- **Focus areas** -- any priorities already known? Customer commitments?
- **Constraints** -- team capacity, deadlines, dependencies?

## Steps

### 1. Scan current quarter

Scan `projects/` for active work. For each project:
- Check for a README or requirements doc
- Count tickets (how many FS.N files exist?)
- Look for validation plans (indicates maturity)
- Note any [NEEDS INPUT] markers

> "Here's what I see for Q[N]:
>
> **Projects:**
> - [slug]: [N] tickets, [status assessment]
> - [slug]: [N] tickets, [status assessment]
>
> How does this match your view?"

**Checkpoint:** Fill in gaps -- things not yet in the hub, work that happened outside.

### 2. Assess completion

For each project, estimate where it stands:
- **Requirements**: defined / in progress / missing
- **Specs**: complete / partial / not started
- **Tickets**: broken down / in progress / not started
- **Validation**: planned / not planned

> "Based on what's in the hub, here's my assessment:
> [table of projects with status]
>
> Anything I'm misreading?"

**Checkpoint:** Align on current state.

### 3. Identify carryover

Items that aren't complete and should carry forward:

> "These look like they need to carry into next quarter:
> - [item]: [reason]
> - [item]: [reason]
>
> Agree? Anything to drop or deprioritize?"

**Checkpoint:** Decide what carries forward.

### 4. Plan next quarter

Discuss what's coming:

> "For Q[N+1], what are the priorities? Let's think about:
> - Customer commitments (check knowledge/feedback/ for pending requests)
> - Carryover items
> - New features or improvements
> - Technical debt or housekeeping
>
> What's on your list?"

Work through the list, helping prioritize and scope.

### 5. Set up folders (optional)

Ask: *"Want me to create the project folders for next quarter? I can set up the standard structure for each item."*

If yes, route to `project-setup` playbook for each new project.

### 6. Wrap up

> "Here's the Q[N+1] plan:
> - [N] projects planned
> - [N] items carried over
> - [N] new initiatives
>
> Folders created: [list, if applicable]"
