# Playbook: Hotfix (P0 Emergency)

Handle production emergencies. Fix first, document within 48 hours.

---

## When to use this playbook

- Production is down or severely degraded
- Patient safety or data integrity is at risk
- The fix cannot wait for normal spec-chapter workflow

---

## Steps

### 1. Fix first

Production stability takes priority over process.

- Identify and deploy the fix.
- Communicate to stakeholders (incident channel, status page).
- The fix may be a code change, configuration change, rollback, or infrastructure action.

### 2. Create or update the spec chapter (within 48 hours)

After the immediate crisis is resolved:

**If an existing chapter covers the affected feature:**
- Add a "Regression Fix" or "Hotfix" subsection to section 1.
- Document what broke and what was changed.
- Update section 4 with verification evidence for the fix.
- Update section 9 (change history).

**If no chapter exists:**
- Create a new chapter following `playbooks/new-chapter.md`.
- Document the incident, the fix, and the evidence.

### 3. Verify the fix

- Run the full test suite.
- Add regression tests for the specific failure (with REQ markers).
- Archive CI artifacts.
- Update section 4 with evidence.

### 4. Post-incident review

Confirm that:
- [ ] The spec chapter is complete and accurate
- [ ] The hazard inventory is updated if a new system-level risk was discovered
- [ ] The test suite covers the failure mode (regression test exists)
- [ ] Root cause is documented
- [ ] Follow-up chapters are created if the incident revealed broader issues

### 5. Release the hotfix

Follow the release process:
- Create a signed tag for the hotfix release: `git tag -s v{X.Y.Z+1}`
- Update release notes
- Close the incident ticket

---

## The 48-hour rule

The fast path exists so teams don't invent their own during a crisis. The traceability still happens — just retroactively, with a defined deadline.

If 48 hours is not enough (complex multi-system incidents), escalate the timeline to the tech lead. Document the reason for delay in the chapter's change history.

---

## Checkpoint

- [ ] Production is stable
- [ ] Fix deployed and verified
- [ ] Spec chapter created or updated (within 48h)
- [ ] Regression tests added with REQ markers
- [ ] Hazard inventory reviewed
- [ ] Post-incident review completed
- [ ] Hotfix release tagged and signed
