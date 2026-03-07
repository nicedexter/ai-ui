# Skill: Risk Controls (Section 2)

Section 2 documents hazards, risk control measures, and residual risk assessment for the feature. Required by ISO 14971.

---

## What goes in section 2

- **Hazards** identified for this feature
- **Risk control measures** for each hazard (design, protective, information)
- **Residual risk assessment** after controls are applied
- **References** to the system-level hazard inventory

---

## Feature-level vs system-level risks

### Feature-level (in the chapter)
Risks specific to this feature's behavior:
```markdown
| Hazard | Severity | Probability | Risk Control | Residual Risk |
|--------|----------|-------------|--------------|---------------|
| Route sends driver to closed road | Moderate | Low | Validate road data against real-time API | Low — API covers 95% of closures |
```

### System-level (in hazard inventory)
Risks that span features — system-wide failure modes, shared dependencies, cross-module data integrity:
```markdown
## HAZ-SYS-003: Database corruption during concurrent writes
Affected chapters: UR-TOUR-001, UR-SHIFT-002, UR-CAL-001
Risk control: Transactional writes with row-level locking
```

Each chapter's section 2 references the inventory for system-level hazards and adds feature-specific ones locally.

---

## The hazard inventory

Lives at:
```
specs/hazard_inventory.md
```

Reviewed at each release. Updated when:
- A new chapter introduces a system-level hazard
- A production incident reveals a previously unidentified risk
- Support escalations, vulnerability advisories, or CAPA inputs trigger review
- Post-market surveillance data indicates a new risk

This satisfies ISO 14971's requirement for a risk management file that covers the entire product lifecycle.

---

## Who writes risk controls

**Humans**, refined with AI assistance.

Risk identification requires domain knowledge, clinical understanding, and judgment about what can go wrong. AI can help structure the risk table, suggest common hazard patterns, and ensure completeness — but the substance comes from humans.

---

## Risk control hierarchy

Apply controls in this order of preference:
1. **Design control** — Eliminate the hazard by design (safest)
2. **Protective measure** — Add barriers or warnings
3. **Information for safety** — Labels, documentation, training (least preferred)

Document which type of control you chose and why.

---

## Connecting to verification

Every risk control must be verifiable. Section 4 (verification) should include tests that confirm each control works:

```
Risk control: "Route optimizer rejects routes exceeding shift limit"
→ Verified by: REQ-TOUR-001 test suite (see section 4)
```

If a risk control cannot be verified through automated testing (e.g., training, labeling), document the verification method in section 2 directly.
