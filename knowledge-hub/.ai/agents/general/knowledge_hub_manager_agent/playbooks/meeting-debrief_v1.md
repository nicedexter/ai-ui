# Meeting Debrief

Process a meeting transcript (or raw notes) into structured, well-organized meeting documentation through a collaborative review.

## Inputs

Ask the user for:
- **Transcript or notes** -- pasted text, file path, or audio transcript
- **Meeting date and description** -- to locate or create the meeting folder
- **Where to store** -- personal workspace or inside a project/ticket folder?

## Steps

### 1. Read the transcript

Read the full transcript carefully.

### 2. Propose key points to keep

Present a structured extraction to the user for discussion:

> "I've gone through the transcript. Here's what I think are the key elements:
>
> **Attendees:** [list]
>
> **Key discussion points:**
> 1. [topic] -- [brief summary]
> 2. [topic] -- [brief summary]
>
> **Decisions I identified:**
> - [decision] (by [who])
>
> **Action items I found:**
> - [who]: [what] (by [when])
>
> **Open questions:**
> - [unresolved item]
>
> Let's go through these one by one. Does the attendee list look complete? Are there discussion points I missed?"

**Checkpoint:** Work through each section with the user:
- **Discussion points**: "Are these the right topics? Should any be merged, split, or dropped?"
- **Decisions**: "Did I capture these correctly? Were there other decisions made implicitly?"
- **Action items**: "Are owners and deadlines correct? Any action items I missed?"
- **Open questions**: "Anything else left unresolved that we should flag?"

### 3. Agree on what to write

Once the user has validated each section:

> "Here's the final version we've agreed on. Shall I write this now?"

**Checkpoint:** Get explicit approval before creating any files.

### 4. Write the files

Save to the agreed location:
- **Personal**: `workspaces/{you}/meeting_notes/YYYY-MM-DD_description/`
- **Project-specific**: inside the project folder as `meetings-notes/`

Save the transcript to `transcript.md`. Create `summary.md` using the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/meeting/summary_v1.md`, filled with the agreed content.

### 5. Personal notes (if requested)

Ask: *"Would you like to add your personal notes? What are your main takeaways?"*

If yes, create `notes_firstname_lastname.md` using the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/meeting/personal-notes_v1.md`.

### 6. Follow-up

Ask: *"Should any of these action items become tickets? Any feedback that should go to knowledge/feedback/?"*

Route to the appropriate playbook if needed.
