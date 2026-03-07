# Playbook: Implement from Spec Chapter

AI generates design and code from a spec chapter that has reached `ready-for-build`.

---

> **Scope:** This playbook covers the full flow from `ready-for-build` to `verified` — design, implementation, and verification in one pass. For a standalone deep-dive on verification alone (e.g., completing section 4 after code is already merged), see `playbooks/verify-chapter.md`.

## Prerequisites

- [ ] Chapter status is `ready-for-build`
- [ ] Sections 1-2 are reviewed and approved
- [ ] Safety class is assigned
- [ ] Design approach is agreed (tech lead has signed off on the gate)

---

## Steps

### 1. Update status

```markdown
Status: implementing | Safety: Class B | Version: {X.Y}
```

### 2. Generate design (section 3)

AI reads sections 1 and 2 and generates section 3:
- Architectural decisions
- Component boundaries
- API contracts
- Dependencies and SOUP (with versions and known anomalies)
- Third-party components

**AI prompt pattern:**
```
Read this spec chapter's requirements (section 1) and risk controls (section 2).
Generate section 3 (Design) including:
- Component architecture
- API contracts
- Dependencies with versions
- How risk controls are implemented in the design
Reference each design decision back to the requirement it satisfies.
```

### 3. Human reviews design

**CHECKPOINT — pause for human review.**

Tech lead or designated reviewer checks:
- Does the design satisfy all requirements?
- Are integration points correct?
- Are risk controls properly reflected in the design?
- Are dependencies acceptable (versions, licenses, known vulnerabilities)?

### 4. Implement code

AI generates code from the approved design:
- Follow established patterns and coding standards
- Reference the spec chapter in code comments where needed
- Generate tests with REQ markers for every requirement

### 5. Generate verification evidence (section 4)

After implementation, AI:
1. Runs the test suite
2. Collects CI artifacts (run IDs, JUnit reports, coverage)
3. Generates the traceability table (REQ → test → result)
4. Fills section 4 with evidence and immutable artifact links

### 6. Code review

PR must include:
- The code changes
- The updated spec chapter (section 3 filled, section 4 with evidence)
- All tests passing with REQ markers
- Static analysis clean

PR review confirms:
- Code correctness and integration
- Evidence links are valid and point to archived artifacts
- Traceability is complete (every REQ has linked evidence)

### 7. Update status

After code review approval and merge:
```markdown
Status: verified | Safety: Class B | Version: {X.Y}
```

---

## Chapter appendix splitting

If section 3 or section 4 grows large, add appendix files inside the chapter folder:
- `design.md` — Section 3 detail
- `verification.md` — Section 4 detail

Link from `README.md`'s corresponding section header.

---

## Checkpoint

- [ ] Section 3 (design) complete and reviewed
- [ ] Code implemented and tests passing
- [ ] Section 4 (verification) complete with immutable CI links
- [ ] Traceability table shows every REQ with linked evidence
- [ ] PR approved and merged
- [ ] Status is `verified`

---

## Next step

Proceed to `playbooks/validate-chapter.md` for validation on representative system.
