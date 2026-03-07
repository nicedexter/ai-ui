# Skill: Requirements (Section 1)

Section 1 of the spec chapter defines **what the feature must do**. It is the single most important section — everything downstream depends on it.

---

## What goes in section 1

- User stories or feature descriptions
- Acceptance criteria (measurable, testable)
- Applicable standards and constraints
- Regulatory references (if any)
- Dependencies on other chapters or external systems

---

## ID conventions

### Chapter-level ID (UR-)
Each chapter has a stable identifier:
```
UR-{DOMAIN}-{NNN}
```
Example: `UR-TOUR-001: Route Optimization`

- **UR** = User Requirement (the chapter-level identifier)
- **DOMAIN** = Short uppercase code (TOUR, AUTH, SHIFT, CAL, etc.)
- **NNN** = Sequential within the domain (001, 002, 003...)

### Requirement-level ID (REQ-)
Individual requirements within a chapter use:
```
REQ-{DOMAIN}-{NNN}
```
Example: `REQ-TOUR-001: Route must not exceed 8 hours`

- These are the IDs that tests reference.
- CI enforces the link: tests must carry a REQ marker, PRs fail if a new or changed requirement has no linked evidence.

---

## Acceptance criteria format

Write acceptance criteria that are:
- **Specific** — one behavior per criterion
- **Measurable** — can be verified by a test
- **Unambiguous** — two engineers would agree on pass/fail

Good:
```
REQ-TOUR-001: Route duration must not exceed the driver's remaining shift hours.
Acceptance: Given a driver with 3h remaining, when a 4h route is proposed, then the system rejects it with error "Exceeds shift limit."
```

Bad:
```
The system should handle routes efficiently.
```

---

## CI-enforced traceability

Tests must carry a REQ marker that links back to the requirement:

```python
# test_route_optimization.py
@req("REQ-TOUR-001")
def test_route_rejects_over_shift_limit():
    ...
```

```javascript
// route_optimization.test.ts
// @req REQ-TOUR-001
it('rejects routes exceeding shift limit', () => { ... });
```

The CI pipeline checks:
1. Every test carries a REQ marker.
2. Every new or changed REQ-ID has at least one linked test.
3. PRs fail if traceability is broken.

The implementation of this enforcement (decorator, comment convention, CI script) is up to your team. The principle is non-negotiable: requirements and evidence are linked, and the link is machine-checked.

---

## Who writes requirements

**Humans.** Always.

AI can help structure, format, and identify gaps. But the substance — what the feature must do, why, for whom — comes from people with domain expertise, customer understanding, and judgment.

The BA or Product person owns section 1. They may collaborate with QA (who defines what "correct" looks like) and Engineering (who flags technical constraints).

---

## When requirements are "stable"

Requirements are stable when:
- All acceptance criteria are defined.
- Risk controls (section 2) are addressed.
- Hazard inventory is updated if needed.
- Product + Engineer have reviewed.

The chapter moves from `draft` to `requirements-stable`. This is the gate that allows design work to begin.

---

## Flagging unknowns

If a requirement is unclear or incomplete, do not invent details. Flag it:

```markdown
REQ-TOUR-005: [NEEDS CLARIFICATION: Does the route optimizer account for traffic predictions or only static distances? Pending PM input.]
```

A chapter with open `[NEEDS CLARIFICATION]` flags cannot pass the `requirements-stable` gate.
