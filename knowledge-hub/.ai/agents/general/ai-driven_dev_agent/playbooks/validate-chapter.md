# Playbook: Validate Chapter (Section 5)

Conduct validation testing on a representative system and complete section 5.

---

## Prerequisites

- [ ] Chapter status is `verified`
- [ ] Section 4 (verification) is complete with passing tests
- [ ] Representative system / staging environment is available

---

## Steps

### 1. Prepare the validation environment

Document:
- System version and configuration
- Environment details (staging, production-equivalent, etc.)
- Test data description (anonymized production data, synthetic data, etc.)

### 2. Create the validation protocol

For each acceptance criterion in section 1, define how to validate it on the representative system:

| Test | Acceptance criterion | Method |
|------|---------------------|--------|
| Feature workflow end-to-end | REQ-{DOMAIN}-001 | Manual walkthrough on staging |
| Performance under load | REQ-{DOMAIN}-003 | Load test with production-scale data |
| Usability | General | 3-5 representative users complete key tasks |

### 3. Execute validation

**Humans conduct validation.** This is not automated CI — this is testing on a real system from the user's perspective.

For each test:
- Execute the test
- Record the result (Pass/Fail)
- Capture evidence (screenshots, performance logs, session recordings)
- Note any observations or issues

### 4. Address usability findings

Usability issues discovered during validation:
- **Blocking:** Chapter cannot proceed. Create follow-up REQ in section 1, gate regression to `requirements-stable`.
- **Non-blocking improvement:** Capture as new REQ for next iteration. Note in validation section.

### 5. Complete sections 6-7

Before the chapter can be validated:

**Section 6 (Operational Considerations):**
- Logging and monitoring
- Rollout/rollback procedure
- Migrations and backward compatibility
- Alerting

Brief for simple features. Required for anything in production.

**Section 7 (Security and Privacy):**
- Data classification
- Threat model notes (if applicable)
- Dependency/SBOM notes
- Abuse cases considered

Brief for internal features. Required for anything user-facing.

### 6. Write section 5

Document:
- Environment and configuration
- Validation protocol and results
- Usability observations
- Performance measurements
- Conclusion and validator identity

See `skills/validation.md` for the detailed format.

### 7. Update status

```markdown
Status: validated | Safety: Class B | Version: {X.Y}
```

---

## Checkpoint

- [ ] Validation conducted on representative system
- [ ] All acceptance criteria tested and passed
- [ ] Usability confirmed (where applicable)
- [ ] Sections 6-7 addressed (scaled by risk)
- [ ] Section 5 complete with evidence
- [ ] Status is `validated`

---

## Next step

Proceed to `playbooks/approve-release.md` for approval and release.
