# Playbook: Verify Chapter (Section 4)

Complete the verification evidence for a spec chapter after implementation.

> **Scope:** This playbook is a standalone deep-dive for completing section 4 (verification). If you are running the full flow from design through verification, use `playbooks/implement-chapter.md` instead — it includes these steps in context.

---

## Prerequisites

- [ ] Code is implemented and merged (or ready for merge)
- [ ] Tests exist with REQ markers for every requirement
- [ ] CI pipeline runs successfully

---

## Steps

### 1. Confirm test coverage

Check that every requirement in section 1 has at least one test:

```
REQ-{DOMAIN}-001 → test_function_a (unit), test_integration_a (integration)
REQ-{DOMAIN}-002 → test_function_b (unit)
REQ-{DOMAIN}-003 → test_system_workflow (system)
```

If any REQ-ID is missing test coverage, write the missing tests.

### 2. Run the full test suite

Execute all tests and collect:
- Pass/fail counts per suite (unit, integration, system)
- Coverage report
- JUnit/test report files

### 3. Run static analysis

Execute:
- Linting (code style, complexity)
- Type checking (if applicable)
- Security scanning (dependency vulnerabilities)
- SBOM generation (if applicable)

### 4. Archive artifacts

All verification artifacts must be archived to the controlled artifact store:

| Artifact | Archive location |
|----------|-----------------|
| CI run log | `{artifact-store}/runs/{run-id}/log` |
| JUnit report | `{artifact-store}/runs/{run-id}/junit.xml` |
| Coverage report | `{artifact-store}/runs/{run-id}/coverage/` |
| Static analysis | `{artifact-store}/runs/{run-id}/static-analysis.json` |
| SBOM | `{artifact-store}/runs/{run-id}/sbom.json` |

**Links must point to archived artifacts, not expiring CI UI pages.**

### 5. Write section 4

Structure the section with:

1. **Test summary table** — suites, counts, coverage
2. **CI evidence** — run ID, commit hash, links to archived artifacts
3. **Code review** — PR number, reviewers, date, decision
4. **Traceability table** — every REQ-ID mapped to test(s) and result

See `skills/verification.md` for the detailed format.

### 6. Submit for code review

The PR includes:
- Code changes
- Updated spec chapter with section 4
- All referenced artifacts archived

---

## Verification depth by safety class

| Class | Required |
|-------|----------|
| A | System-level tests only |
| B | Unit + integration + system tests |
| C | All levels + formal review of test adequacy |

---

## Checkpoint

- [ ] Every REQ-ID has linked test(s) with results
- [ ] All tests pass
- [ ] Static analysis has no critical/high findings
- [ ] All artifacts archived to controlled store
- [ ] Section 4 links point to archived (not expiring) artifacts
- [ ] Code review completed and recorded
- [ ] Chapter status updated to `verified`
