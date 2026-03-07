# Playbook: Approve and Release

Complete section 8 (approval) and create the release baseline.

---

## Prerequisites

- [ ] Chapter status is `validated`
- [ ] Sections 1-7 are complete
- [ ] All verification evidence is archived and linked
- [ ] Validation evidence is complete

---

## Steps

### 1. Conduct design review

Per safety class:

**Class A:** Engineer self-review + PR approval by one peer.

**Class B:** PR approval by peer + tech lead or designated reviewer. The PR review serves as the design review.

**Class C:** Formal design review meeting with named participants. Record:
- Meeting date and duration
- Participants (names and roles)
- Each section reviewed
- Decision (approved / approved with conditions / rejected)
- Open items and resolution plan

### 2. Complete section 8

```markdown
## 8. Approval

| Role | Name | Date | Decision |
|------|------|------|----------|
| Engineer | @developer | {date} | Approved |
| Tech Lead | @tech-lead | {date} | Approved |

### Design review
- **PR:** #{number}
- **Review date:** {date}
- **Decision:** Approved
- **Open items:** None
```

### 3. Update status

```markdown
Status: approved | Safety: Class B | Version: {X.Y}
```

### 4. Close the ticket

The Jira/Linear ticket that pointed to this chapter can now be closed.

### 5. Prepare for release (when ready)

When all chapters for the release are approved:

#### Review hazard inventory
- [ ] Hazard inventory is current
- [ ] All new hazards from approved chapters are reflected
- [ ] Production incidents since last release are reviewed for risk impact

#### Create the release tag

```bash
# Class B/C: cryptographically signed tag
git tag -s v{X.Y.Z} -m "Release v{X.Y.Z}: {summary}"

# Class A: annotated tag is sufficient
git tag -a v{X.Y.Z} -m "Release v{X.Y.Z}: {summary}"
```

#### Verify release conditions
- [ ] Tag created from protected branch
- [ ] Tag signed by authorized releaser (SSO + MFA)
- [ ] All status checks passing
- [ ] Release notes updated

### 6. Update chapter status

```markdown
Status: released | Safety: Class B | Version: {X.Y}
```

---

## Post-release

- The living spec continues evolving on the development branch.
- Every post-release change goes through the same process: update → review → approve → tag.
- The signed tag is the frozen Design History File baseline.

---

## Checkpoint

- [ ] Design review completed per safety class
- [ ] Section 8 signed by required approvers
- [ ] Ticket closed
- [ ] Hazard inventory confirmed current
- [ ] Git tag created and signed (Class B/C)
- [ ] Release notes updated
- [ ] All artifact links verified as valid and archived
