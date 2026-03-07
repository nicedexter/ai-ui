# Validation Plan: [Feature / Ticket Name]

**Project:** [Project name / ticket reference]
**Author:** [Name]
**Date:** [YYYY-MM-DD]
**Tickets covered:** [FS.1, FS.2, FS.3, etc.]

## Prerequisites

### Environment Setup
- [Required configuration, feature flags, etc.]

### Test Data
- [Required test data, patient records, invoice states, etc.]

### Dependencies
- [Services that must be running, integrations that must be available]

## Test Cases

### FS.[N] -- [Ticket Name]

#### TC-[N].1: [Test Case Name]

**Precondition:** [Initial state]

**Steps:**
1. [Action 1]
2. [Action 2]
3. [Action 3]

**Expected Result:** [What should happen]

**Status:** [ ] Pass / [ ] Fail

---

#### TC-[N].2: [Test Case Name]

**Precondition:** [Initial state]

**Steps:**
1. [Action 1]
2. [Action 2]

**Expected Result:** [What should happen]

**Status:** [ ] Pass / [ ] Fail

---

## Regression Checks

Existing behavior that must not break:

| Scenario | Expected | Status |
|----------|----------|--------|
| [Existing feature 1] | [Still works as before] | [ ] |
| [Existing feature 2] | [Still works as before] | [ ] |

## Edge Cases

| Scenario | Expected | Status |
|----------|----------|--------|
| [Boundary condition 1] | [Expected behavior] | [ ] |
| [Empty/null input] | [Expected behavior] | [ ] |
| [Concurrent access] | [Expected behavior] | [ ] |

## Notes

[Any observations, known limitations, or follow-up items discovered during testing.]
