# Playbook: Meeting to Specs

Process meeting notes or transcripts into structured requirements in spec chapters.

---

## Prerequisites

- [ ] Meeting notes or transcript available
- [ ] Target domain folder exists in `specs/{domain}/`

---

## Steps

### 1. Capture the meeting

Use `templates/meeting_notes.md` during or after the meeting. Capture:
- **Decisions** (D1, D2, ...) — what was agreed
- **Action items** — who does what by when
- **Open questions** — unresolved items
- **Requirements discussed** — features, constraints, acceptance criteria
- **Spec impacts** — which existing chapters are affected

### 2. Store the raw transcript

Raw recordings and full transcripts go to **controlled storage** (access-controlled location, not the public repo). This is the privacy-safe boundary.

What enters the repo is the **sanitized requirements extract** — stripped of:
- Customer names
- Credentials and secrets
- Incident details
- Personal or medical context

### 3. Extract requirements

AI processes the meeting notes into structured requirements:

For each feature discussed:
1. Identify if an existing chapter covers it, or if a new chapter is needed.
2. Structure requirements with REQ-IDs and acceptance criteria.
3. Flag ambiguities as `[NEEDS CLARIFICATION: reason]`.

**AI prompt pattern:**
```
Read the meeting notes below. For each feature or requirement discussed:
1. Identify the domain and feature.
2. Write a structured requirement with a REQ-ID.
3. Write measurable acceptance criteria.
4. Flag anything unclear as [NEEDS CLARIFICATION].
5. Note which existing spec chapters are impacted.
```

### 4. Update or create spec chapters

**Existing chapter:** Add new requirements to section 1. Update version number. Record change in section 9.

**New chapter:** Follow `playbooks/new-chapter.md` to create the chapter.

### 5. Update hazard inventory

If the meeting discussed new risks or system-level concerns, update `hazard_inventory.md`.

### 6. Capture action items

Non-spec action items (process changes, team decisions, infrastructure) stay in the meeting notes file. Don't force everything into spec chapters.

---

## Checkpoint

- [ ] All discussed requirements are captured in spec chapters
- [ ] Meeting notes are stored with decisions and action items
- [ ] Raw transcript is in controlled storage (not the repo)
- [ ] Ambiguities are flagged with `[NEEDS CLARIFICATION]`
- [ ] Hazard inventory updated if needed
- [ ] Affected chapters have updated version numbers

---

## Tips

- Process meeting notes the same day. Context fades fast.
- One meeting may produce requirements for multiple chapters across multiple domains.
- Not everything in a meeting is a requirement. Decisions and action items are valuable but may not belong in spec chapters.
- The meeting notes file itself can be committed to a `meetings/` folder in the repo if your team wants a durable record of decisions.
