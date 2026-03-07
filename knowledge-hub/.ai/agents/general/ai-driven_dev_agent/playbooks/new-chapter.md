# Playbook: New Spec Chapter

Create a new spec chapter for a feature. This is the starting point for any new work.

---

## Prerequisites

- [ ] Domain folder exists in `specs/{domain}/`
- [ ] Feature name and scope are defined
- [ ] Safety class is known or estimated (default: Class B)

---

## Steps

### 1. Determine the chapter ID

Assign a UR-ID following the convention:
```
UR-{DOMAIN}-{NNN}
```

Check existing chapters in the domain folder to find the next available number.

### 2. Create the chapter folder

Create `specs/{domain}/{feature_name}/README.md` using the template:
- **Class B/C:** Use `templates/spec_chapter.md`
- **Class A:** Use `templates/spec_chapter_minimal.md`

If the domain folder does not have a `README.md` (domain index) yet, create one from the domain index convention (see `skills/spec-chapter.md`).

### 3. Fill the header

```markdown
# UR-{DOMAIN}-{NNN}: {Feature Name}
Status: draft | Safety: Class {A|B|C} | Version: 0.1
```

### 4. Write section 1 (Requirements)

This is the human thinking step. The BA or Product person writes:
- What the feature must do
- User stories or feature descriptions
- Acceptance criteria (measurable, testable)
- Constraints and dependencies
- Each requirement gets a REQ-ID: `REQ-{DOMAIN}-{NNN}`

> **AI assistance:** AI can help structure and format requirements from notes, conversations, or meeting transcripts. The substance must come from a human.

Flag unknowns: `[NEEDS CLARIFICATION: reason]`

### 5. Write section 2 (Risk Controls)

- Identify feature-level hazards
- Define risk control measures
- Assess residual risk
- Reference the system-level hazard inventory
- Update `hazard_inventory.md` if new system-level hazards are identified

### 6. Create the Jira/Linear ticket

Create the pointer ticket:
- Title: `{Domain} — {Feature Name}`
- Description: `Spec: specs/{domain}/{feature_name}/`
- Priority and sprint assignment per PM decision

### 7. Move to requirements-stable

When sections 1-2 are complete and reviewed:
- All acceptance criteria defined
- Risk controls addressed
- Hazard inventory updated if needed
- Product + Engineer have reviewed

Update the status:
```markdown
Status: requirements-stable | Safety: Class B | Version: 0.2
```

---

## Checkpoint

Before proceeding to design:
- [ ] Section 1 has complete requirements with REQ-IDs
- [ ] Section 2 has risk controls referencing hazard inventory
- [ ] No unresolved `[NEEDS CLARIFICATION]` flags
- [ ] Safety class assigned
- [ ] Ticket created with link to chapter
- [ ] Status is `requirements-stable`

---

## Next step

When the chapter is `requirements-stable` and pulled into a sprint for building, proceed to `playbooks/implement-chapter.md`.
