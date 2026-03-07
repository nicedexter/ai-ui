# Skill: Verification (Section 4)

Section 4 proves that the design meets the requirements. It is the evidence section — what an auditor will trace to confirm the feature works as specified.

---

## What goes in section 4

- Unit test results with REQ markers
- Integration test results
- System test results
- Code review records (PR links)
- Static analysis results (linting, type checking, security scanning)
- Coverage reports
- Links to **immutable CI artifacts**

---

## Evidence must be durable

A chapter that says "tests pass" is not evidence. Evidence is:
- A **CI run ID** that an auditor can pull up two years from now
- The exact code, environment, and configuration that was tested
- The actual test results (JUnit reports, coverage data)

### Artifact retention rule

All verification artifacts must be archived to a controlled artifact store with write-once or access-controlled retention:

| Artifact | Where archived | Retention |
|----------|---------------|-----------|
| CI run logs | Artifact store (S3, Artifactory, etc.) | Per QMS record retention procedure |
| JUnit/test reports | Same | Same |
| Coverage reports | Same | Same |
| Static analysis output | Same | Same |
| SBOM | Same | Same |
| Build provenance | Same | Same |

**Links in spec chapters must point to the archived artifact, not to an expiring CI UI page.** If your CI provider purges logs after 30 days, archive them before they disappear.

---

## REQ traceability in tests

Every test must carry a REQ marker linking it to a requirement:

```python
@req("REQ-TOUR-001")
def test_route_duration_within_shift():
    ...

@req("REQ-TOUR-002")
def test_route_avoids_restricted_zones():
    ...
```

CI enforces:
1. Tests carry REQ markers.
2. Every new or changed REQ-ID has at least one linked test.
3. PRs fail if traceability is broken.

---

## Verification depth by safety class

| Safety class | Required verification |
|-------------|---------------------|
| Class A | System-level tests only |
| Class B | Unit + integration + system tests |
| Class C | All levels + formal review of test adequacy |

---

## How to write section 4

Structure it as a summary with links:

```markdown
## 4. Verification

### Test summary
| Test suite | Tests | Pass | Fail | Coverage |
|-----------|-------|------|------|----------|
| Unit tests | 42 | 42 | 0 | 94% |
| Integration tests | 12 | 12 | 0 | — |
| System tests | 5 | 5 | 0 | — |

### CI evidence
- **Run ID:** [CI-2026-0225-001](https://artifacts.example.com/runs/CI-2026-0225-001)
- **Commit:** abc123def
- **JUnit report:** [link to archived artifact]
- **Coverage report:** [link to archived artifact]
- **Static analysis:** [link to archived artifact] — 0 critical, 0 high findings

### Code review
- **PR:** #456 — Reviewed by @tech-lead, @peer-dev
- **Review date:** 2026-02-25
- **Decision:** Approved with no outstanding items

### Traceability
| Requirement | Test(s) | Result |
|------------|---------|--------|
| REQ-TOUR-001 | test_route_duration_within_shift | Pass |
| REQ-TOUR-002 | test_route_avoids_restricted_zones | Pass |
```

---

## AI's role in verification

AI generates:
- Test code from requirements (with REQ markers)
- Traceability tables from test results
- Section 4 documentation from CI output

Humans verify:
- Test adequacy (do the tests actually prove the requirement?)
- Edge cases that require domain knowledge
- Integration points between modules
- That the evidence links are correct and immutable
