# Bug Intake

Document a bug, analyze its scope, and plan the fix. Create the proper folder structure for tracking.

## Inputs

Ask the user for:
- **Ticket reference** -- [TICKET-ID] (if already in your issue tracker) or a description
- **What's broken** -- symptoms, error messages, affected users
- **How to reproduce** -- steps, environment, data conditions
- **Severity** -- blocking, major, minor, cosmetic

## Steps

### 1. Understand the bug

Discuss with the user to get a clear picture:

> "Let me make sure I understand:
> - **What happens:** [symptom]
> - **What should happen:** [expected behavior]
> - **When it happens:** [conditions]
> - **Who is affected:** [users/customers]
>
> Is that accurate?"

**Checkpoint:** Confirm understanding.

### 2. Check for related issues

Scan `projects/` for potentially related issues:

> "I see [TICKET-ID] in projects which might be related -- it's about [topic]. Is this the same issue or separate?"

### 3. Create the folder

Determine the path: `projects/{domain}/{bug-slug}/`.

> "I'll create the bug folder at `projects/{domain}/{bug-slug}/`. Sound right?"

**Checkpoint:** Confirm path.

### 4. Write the bug summary

Draft a summary document covering:
- **Description**: What's broken and the expected behavior
- **Reproduction steps**: How to trigger it
- **Root cause analysis**: If known or hypothesized
- **Impact**: Who and what is affected
- **Proposed fix scope**: What needs to change

> "Here's my draft of the bug summary. Let's review each section."

**Checkpoint:** Iterate on the summary.

### 5. Ticket breakdown (if needed)

For bugs that require changes across multiple components:

> "This fix touches [components]. Should I break it into tickets?
>
> | Ticket | Component | Description |
> |--------|-----------|-------------|
> | FS.1.BE | Backend | [fix description] |
> | FS.2.WEB | Web frontend | [fix description] |

For simple, single-component bugs, a ticket breakdown may not be needed.

### 6. Validation plan (optional)

Ask: *"Should we write a test plan to verify the fix? This would help QA."*

If yes, draft test cases covering:
- The original bug scenario (must pass after fix)
- Related scenarios (must not regress)
- Edge cases

### 7. Wrap up

> "Bug documented at `[path]`. Here's what we created:
> - Summary: [path]
> - Tickets: [list] (if applicable)
> - Test plan: [path] (if applicable)
>
> Ready for development."
