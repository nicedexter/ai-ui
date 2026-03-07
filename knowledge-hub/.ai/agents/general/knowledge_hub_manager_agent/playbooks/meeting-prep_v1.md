# Meeting Preparation

Prepare for an upcoming meeting by gathering context and working through an agenda together.

## Inputs

Ask the user for:
- **Meeting date** (YYYY-MM-DD)
- **Short description** (for the folder name, e.g., "sprint-review")
- **Where to store notes** -- personal (`workspaces/{you}/meeting_notes/`) or project-specific?
- **Attendees** (if known)
- **Topics to cover** (if known)

## Steps

### 1. Gather context

Read relevant recent materials:
- If project-specific: read the project's requirements, recent tickets, any previous meeting notes in the project folder
- If personal: check the user's workspace for recent notes
- Check for any open items or [NEEDS INPUT] markers in relevant areas
- Scan `knowledge/feedback/` if the meeting involves a customer

### 2. Propose an agenda

Based on the gathered context, propose a draft agenda:

> "Based on what I've read, here's what I'd suggest:
> 1. [topic]
> 2. [topic]
> 3. Open items from [source]
>
> Does this capture what you want to cover? Anything to add, reorder, or remove?"

**Checkpoint:** Iterate on the agenda until the user is satisfied.

### 3. Discuss preparation needs

For each agenda item, ask:
- "Do we need any specific data or documents ready for this topic?"
- "Are there open questions we should think about beforehand?"

**Checkpoint:** Confirm the user is happy with the final agenda and preparation plan.

### 4. Create the meeting folder (optional)

If the user wants structured notes:

> "I'll create a meeting folder at [path]. Want me to pre-fill a summary.md with the agenda?"

Use the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/meeting/summary_v1.md`, pre-filled with the agreed agenda, date, and attendees.

**Checkpoint:** Confirm before creating.

> "Meeting prep done. Folder at [path], agenda ready."
