# Playbook: Change Control

Handle requirement changes mid-flight. Protect traceability while staying agile.

---

## When to use this playbook

- Requirements change after a chapter has passed `requirements-stable`.
- Scope changes during implementation.
- External factors force a design change (regulatory, dependency, customer).
- A bug or incident reveals a missing requirement.

---

## Gate regression rule

**If requirements change after `ready-for-build`, the chapter returns to `requirements-stable`.**

The change is recorded in section 9 (change history) and the impacted sections (design, verification) are re-evaluated.

---

## Scenarios

### 1. Requirements change, chapter is `draft` or `requirements-stable`

**Impact:** Low. The chapter hasn't been built yet.

**Steps:**
1. Update section 1 with the changed requirements.
2. Update section 2 (risk) if the change affects hazards.
3. Update the version number.
4. Record the change in section 9.
5. Continue normal flow.

### 2. Requirements change, chapter is `ready-for-build` or `implementing`

**Impact:** Medium. Design and/or code may need to change.

**Steps:**
1. **Regress the chapter** to `requirements-stable`.
2. Update section 1 with the changed requirements.
3. Update section 2 (risk) if needed.
4. Record the change in section 9 with impact assessment:
   - Which sections are affected?
   - Is the existing design still valid?
   - Do existing tests need to change?
5. Tech lead reviews the impact and re-approves `ready-for-build`.
6. Resume implementation — re-generate or update sections 3-4 as needed.

### 3. Requirements change, chapter is `verified` or later

**Impact:** High. Verified work may be invalidated.

**Steps:**
1. **Regress the chapter** to `requirements-stable`.
2. Update section 1.
3. Conduct full impact assessment:
   - Which verification evidence is invalidated?
   - Which validation tests need re-running?
   - Are other chapters affected?
4. Record everything in section 9.
5. Re-execute the full flow from `ready-for-build` through `verified`.
6. Re-validate if validation evidence is affected.

### 4. Scope reduction (de-scoping a requirement)

**Steps:**
1. Mark the requirement as de-scoped in section 1 (don't delete it).
2. Record the decision, reason, and who decided in section 9.
3. Assess hazard inventory impact.
4. Remove or update related tests.
5. Update verification evidence.

### 5. External dependency change

**Steps:**
1. Assess impact on requirements and design.
2. If requirements are affected, follow scenario 2 or 3 above.
3. If only design is affected, update section 3 and re-verify.
4. Update dependency information (versions, known anomalies).
5. Record in section 9.

---

## Change history format (section 9)

```markdown
## 9. Change History

| Version | Date | Change | Impact | Author |
|---------|------|--------|--------|--------|
| 1.3 | 2026-02-25 | REQ-TOUR-005 added: traffic-aware routing | Design (§3) updated, new tests needed | @ba |
| 1.2 | 2026-02-20 | REQ-TOUR-002 clarified: "restricted zones" defined | Verification (§4) re-run | @pm |
| 1.1 | 2026-02-15 | Initial requirements refined after design review | No impact on verified sections | @ba |
```

---

## Principles

- **Never delete requirements.** Mark them as de-scoped with a decision record.
- **Always record the impact.** What sections are affected? What needs re-work?
- **Gate regression is normal.** It protects traceability. Don't avoid it.
- **The change history is the audit trail.** An auditor reads section 9 to understand evolution.
