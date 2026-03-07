# Playbook: Bug Fix

Handle bug reports. Scale the response to the bug's scope.

---

## Decision: small fix or design flaw?

| Scenario | Action |
|----------|--------|
| **One-line fix**, no design impact | Fix it, reference ticket in commit. No spec chapter needed. |
| **Bug reveals a design flaw** | Update the existing spec chapter, then fix the code. |
| **Bug affects safety-critical feature** | Full chapter update required regardless of fix size. |

---

## Path A: Small fix (no chapter needed)

### Steps
1. Pick up the bug ticket (e.g., `BUG-789`).
2. Fix the code.
3. Add a regression test.
4. Reference the ticket in the commit message: `fix: resolve calendar crash on Sunday view (BUG-789)`.
5. PR, review, merge.
6. Close the ticket.

### When this is appropriate
- The fix is small and self-contained.
- No design changes are needed.
- The feature is Class A, or the fix doesn't affect safety-critical behavior.

---

## Path B: Design flaw (chapter update required)

### Steps
1. Pick up the bug ticket.
2. Open the existing spec chapter (e.g., `shift_constraints/README.md`).
3. Add a "Regression Fix" subsection to section 1 documenting:
   - What the bug was
   - What requirement was affected
   - What the correct behavior should be
4. Update section 3 (design) if the architecture changes.
5. Fix the code.
6. Add regression tests with REQ markers.
7. Update section 4 (verification) with new evidence.
8. PR includes code changes + chapter updates.
9. Chapter proceeds through remaining gates (verified → validated → approved).
10. Close the ticket when the chapter reaches `approved`.

### When this is appropriate
- The bug reveals a missing or incorrect requirement.
- The design needs to change.
- Multiple components are affected.

---

## Path C: Safety-critical bug

### Steps
1. Follow Path B (full chapter update).
2. Additionally: review the hazard inventory for system-level impact.
3. If the bug could have caused harm, update risk controls (section 2).
4. Approval requires the same rigor as the feature's safety class.
5. Consider whether a post-incident review is needed.

---

## Bug triage context

Triage context belongs in the ticket, not the chapter:
- Screenshots and error logs
- Customer reports
- Steps to reproduce
- Environment details

The chapter captures the durable record: what broke, why, how it was fixed, and the evidence that the fix works.

---

## Checkpoint

- [ ] Bug root cause identified
- [ ] Correct path selected (A, B, or C)
- [ ] Fix implemented with regression test
- [ ] Chapter updated if required (Path B/C)
- [ ] Hazard inventory reviewed if safety-critical (Path C)
- [ ] PR reviewed and merged
- [ ] Ticket closed
