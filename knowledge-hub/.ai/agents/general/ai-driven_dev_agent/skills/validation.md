# Skill: Validation (Section 5)

Section 5 proves that the feature works correctly in a representative environment from the user's perspective. Verification (section 4) checks "did we build it right?" Validation checks "did we build the right thing?"

---

## What goes in section 5

- System-level test results on representative product
- Usability evidence (where applicable)
- Performance measurements against acceptance criteria
- Environment and configuration documented
- User acceptance confirmation

---

## Verification vs validation

| | Verification (section 4) | Validation (section 5) |
|---|---|---|
| Question | Does it meet the design? | Does it meet the user's need? |
| Who | Engineers + AI | QA + end users + stakeholders |
| Where | CI environment | Representative production-like system |
| How | Automated tests, code review | Manual testing, usability, performance |
| Evidence | CI artifacts, test reports | Test protocols, user feedback, measurements |

---

## How to write section 5

```markdown
## 5. Validation

### Environment
- **System:** Staging environment (v2.3.1)
- **Configuration:** Production-equivalent (see deployment config #789)
- **Test data:** Anonymized production dataset (1000 routes, 50 drivers)

### Validation protocol
| Test | Acceptance criterion | Result | Evidence |
|------|---------------------|--------|----------|
| Route calculation completes in <2s | REQ-TOUR-003 | Pass — avg 1.2s, p99 1.8s | [Performance log] |
| Driver can view and accept route | Usability | Pass — 5/5 test users completed task | [Session recordings] |
| Route respects all shift constraints | REQ-TOUR-001 | Pass — 0 violations in 1000-route test | [Validation report] |

### Usability notes
Tested with 5 representative users. All completed the route acceptance flow
without assistance. One user suggested larger font for mobile — captured as
improvement REQ-TOUR-010 for next iteration.

### Conclusion
Feature validated against acceptance criteria. Ready for approval.
Validated by: {Name}, {Date}
```

---

## Who conducts validation

**Humans.** Always.

Validation requires judgment about whether the feature meets the user's actual need — not just the specification. AI can help document results, format reports, and structure the section, but the testing and judgment are human.

QA or a designated validator conducts formal validation. For usability aspects, actual end users or representative users should be involved.

---

## Validation depth by safety class

| Safety class | Required validation |
|-------------|-------------------|
| Class A | Functional validation on representative system |
| Class B | Functional + usability validation |
| Class C | Functional + usability + clinical evidence (where applicable) |

---

## After validation

When section 5 is complete:
- Sections 6-7 (operational, security) must be addressed.
- The chapter status moves to `validated`.
- The chapter is ready for approval (section 8).
- The PM can use this chapter as the demo script in sprint demo.
