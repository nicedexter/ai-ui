# Spec Feature

Walk through the full spec pipeline for a feature: requirements -> functional specification -> design -> ticket breakdown. This is the flagship playbook.

## Inputs

Ask the user for:
- **Feature or ticket reference** -- [EPIC-ID], [TICKET-ID], or a description
- **Where it lives** -- existing project folder, or should we create one?
- **How far to go** -- just requirements? Full pipeline? Skip to ticket breakdown?

## Steps

### 1. Understand the scope

If the user points to an existing folder, read what's already there (requirements, previous specs, meeting notes). If starting fresh, discuss the feature:

> "Tell me about this feature. What's the user need? What does success look like?"

Clarify:
- What components are involved? (BE, WEB, APP, HUB)
- Are there dependencies on other work?

**Checkpoint:** Confirm understanding before moving forward.

### 2. Requirements

If `requirements/requirements.md` doesn't exist yet, co-author it:

> "Here's what I understand the requirements to be:
> 1. [requirement]
> 2. [requirement]
> 3. [requirement]
>
> Does this capture it? Anything missing or wrong?"

Use the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/ticket/requirements_v1.md`.

**Checkpoint:** Get explicit approval on the requirements before proceeding.

### 3. Functional specification

Draft `requirements/functional_spec.md` based on the approved requirements:

> "Here's how I'd describe the system behavior:
>
> **[Section 1]:** [behavior]
> **[Section 2]:** [behavior]
>
> Does this match your intent? Any edge cases to add?"

Use the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/ticket/functional-spec_v1.md`.

**Checkpoint:** Iterate until the user is satisfied with the functional spec.

### 4. Design (if needed)

For complex features, propose technical design in `designs/`:

> "This feature touches [components]. I'd suggest a design doc covering:
> - Data model changes
> - API contracts
> - Key implementation decisions
>
> Want to work through this, or skip to ticket breakdown?"

Not every feature needs a design doc. Simple improvements can go straight from functional spec to tickets.

**Checkpoint:** If creating a design, get approval before proceeding.

### 5. Ticket breakdown

This is where spec meets execution. Break the functional spec into individual implementation tickets in `tickets/`:

> "Based on the functional spec, here's how I'd break this down:
>
> | Ticket | Component | Description |
> |--------|-----------|-------------|
> | FS.1.BE | Backend | [description] |
> | FS.2.WEB | Web frontend | [description] |
> | FS.3.APP | Mobile app | [description] |
>
> Does this decomposition make sense? Any tickets to add, merge, or reorder?"

For each approved ticket, create `tickets/FS.N.COMPONENT_description.md` using the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/ticket/ticket-breakdown_v1.md`.

**Checkpoint:** Get approval on the full breakdown before writing individual ticket files.

### 6. Validation plan (optional)

Ask: *"Should we write a validation plan for any of these tickets? Which ones are most critical to test?"*

If yes, co-author test plans in `vp/` using the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/ticket/validation-plan_v1.md`.

### 7. Wrap up

Summarize what was created:

> "Here's what we produced:
> - Requirements: [path]
> - Functional spec: [path]
> - Design: [path] (if applicable)
> - Tickets: [list with paths]
> - Validation plan: [path] (if applicable)
>
> Anything to revise before we're done?"
