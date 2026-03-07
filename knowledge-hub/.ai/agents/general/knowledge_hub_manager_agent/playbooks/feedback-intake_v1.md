# Feedback Intake

Process raw customer feedback into structured, actionable insights. Route each item to the right place in the hub.

## Inputs

Ask the user for:
- **Customer name** -- which customer provided the feedback?
- **Source material** -- pasted text, file path, transcript, email, or notes
- **Context** -- when was this received? What was the occasion? (call, demo, support ticket, etc.)

## Steps

### 1. Read existing feedback

Check `knowledge/feedback/{customer_name}/` for any previous feedback from this customer. Also check if there are existing projects that relate to this customer.

> "I see we already have [N] items from [customer] in `knowledge/feedback/`. Let me check if any of this new feedback overlaps with existing work."

### 2. Store the raw material

Propose saving the raw feedback:

> "I'll save the raw feedback to `knowledge/feedback/{customer_name}/YYYY-MM-DD_description.md`. Does this look right?"

**Checkpoint:** Confirm before writing.

### 3. Extract and categorize

Go through the feedback and extract individual items. For each, identify:
- **What they want** -- the need or pain point
- **Category** -- feature request, bug report, usability issue, general comment
- **Priority signal** -- how urgent did it seem? Is it blocking them?
- **Related hub content** -- does this connect to an existing project, ticket, or feature?

Present the extraction:

> "Here's what I pulled from the feedback:
>
> 1. **[Item]** -- Feature request. Relates to [existing project/none]. Priority: [signal].
> 2. **[Item]** -- Bug report. Might be related to [TICKET-ID].
> 3. **[Item]** -- Usability issue. No existing ticket.
>
> Does this capture everything? Did I misread anything?"

**Checkpoint:** Validate the extraction with the user.

### 4. Propose routing

For each item, suggest where it should go:

> "Here's how I'd route these:
>
> | Item | Action | Destination |
> |------|--------|-------------|
> | [Feature request] | Create project | `projects/{domain}/{feature}/` |
> | [Bug report] | Add to existing project or create new | `projects/{domain}/{bug-slug}/` |
> | [Usability issue] | Flag for next quarter planning | Note in workspace |
>
> Which ones should we act on now?"

**Checkpoint:** The user decides which items to pursue and where.

### 5. Create follow-up items

For each item the user wants to act on, either:
- Create a new project/ticket folder (route to `project-setup` playbook)
- Add to an existing project/ticket
- Note for future planning

### 6. Wrap up

> "Feedback processed. Here's the summary:
> - Raw feedback saved: [path]
> - [N] items extracted
> - [N] routed to projects/tickets
> - [N] noted for future planning
>
> Anything else from this customer?"
