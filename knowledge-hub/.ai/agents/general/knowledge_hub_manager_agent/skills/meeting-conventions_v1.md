# Meeting Conventions

How meeting notes are organized, formatted, and placed in this repository.

## Folder Placement

Meeting notes go where they belong contextually:

| Scope | Location | Example |
|-------|----------|---------|
| Personal meetings and calls | `workspaces/{you}/meeting_notes/` | `workspaces/charles-edouard_bardyn/meeting_notes/` |
| Project-specific meetings | Inside the project folder | `projects/{domain}/{feature}/meetings-notes/` |

**Rule of thumb:** If a meeting is about a specific project or ticket, put the notes with that project or ticket. If it's a personal call, sprint review, or general discussion, put it in your workspace.

## Folder Naming

When creating a meeting folder: `YYYY-MM-DD_description`

- Use the actual meeting date
- Keep the description short and lowercase with hyphens or underscores
- Be specific enough to distinguish from other meetings

Good: `2026-02-19_sprint-review`
Good: `2026-01-15_customer-feedback-call`
Bad: `meeting-notes`, `feb-meeting` (too generic)

**Single meetings** can also be a single file (e.g., `notes.md` or `structured_notes.md`) rather than a folder, especially for quick project discussions.

## Files Inside a Meeting Folder

| File | Required | Purpose |
|------|----------|---------|
| `summary.md` | Recommended | Structured summary with attendees, decisions, action items |
| `transcript.md` | Optional | Raw or cleaned transcript |
| `notes_firstname_lastname.md` | Optional | Personal notes from a specific attendee |
| `structured_notes.md` | Optional | Alternative to summary.md for lighter-weight notes |

### summary.md

The essential meeting record. Should contain:
- **Date and attendees**
- **Key discussion points** -- organized by topic
- **Decisions made** -- clearly stated with who decided
- **Action items** -- who, what, and deadline (if specified)
- **Open questions** -- anything unresolved

### transcript.md

Raw or lightly cleaned transcript from the meeting. Preserve the original content faithfully. Sources can include:
- Automated transcription (Fireflies.ai, Otter.ai, etc.)
- Manual notes converted to transcript format
- Chat logs

### notes_firstname_lastname.md

Personal notes from a specific attendee. Useful for:
- Individual takeaways and reflections
- Items specific to their work
- Personal action items
- Questions they want to follow up on

## Templates

Meeting file templates are in `.ai/agents/general/knowledge_hub_manager_agent/templates/meeting/`:
- `summary_v1.md` -- structured summary template
- `personal-notes_v1.md` -- personal notes template
- `transcript_v1.md` -- transcript header template

Copy these when creating meeting documentation.

## Lightweight Alternative

Not every meeting needs a folder with multiple files. For quick discussions, a single `notes.md` or `prep.md` file inside the relevant project or ticket folder is perfectly fine. Use judgment based on meeting complexity.
