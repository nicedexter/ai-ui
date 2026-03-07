# Skill: Regulatory Compliance

This skill covers the regulatory framework that underpins AI-First Development. The methodology is designed for ISO 13485 / IEC 62304 compliance with EU MDR Class IIa products (IEC 62304 Class B default).

---

## Key regulatory facts

### IEC 62304 allows flexibility

> *"This standard does not prescribe the name, format, or explicit content of the documentation to be produced."*

This means:
- **Documents can be combined.** A single spec chapter containing requirements, design, verification, and validation satisfies the standard.
- **AI-generated documentation is acceptable.** The standard requires review and approval by a responsible person, not that a human typed every word.
- **Markdown in Git is fine.** Git provides version control, approval records, and change history.
- **Auditors audit traceability threads, not document counts.** If an auditor can trace a requirement to the test that proves it works without gaps, you pass.

---

## ISO 13485 clause 7.3 mapping

| Design control element | ISO 13485 clause | IEC 62304 activity | Spec chapter section |
|----------------------|-----------------|-------------------|---------------------|
| Design Input | 7.3.3 | Software Requirements (5.2) | 1. Requirements |
| — | — | Risk Management (ISO 14971) | 2. Risk Controls |
| Design Output | 7.3.4 | Architecture (5.3) + Detailed Design (5.4) | 3. Design + the code |
| Design Verification | 7.3.6 | Unit/Integration/System Testing (5.5-5.7) | 4. Verification |
| Design Validation | 7.3.7 | Validation (IEC 62366 usability) | 5. Validation |
| — | — | Software Release (5.8), post-market | 6. Operational Considerations |
| — | — | Supports IEC 81001-5-1, EU MDR Annex I §17.2 | 7. Security and Privacy |
| Design Review | 7.3.5 | — | 8. Approval |
| Design Change | 7.3.9 | Change Control (8) | 9. Change History |
| Design Transfer | 7.3.8 | Software Release (5.8) | Signed git tag = release baseline |
| Design and Development Plan | 7.3.2 | Software Development Plan (5.1) | `.ai/` framework = the plan |
| — | — | SOUP Management (5.1, 7.1) | 3. Design (dependencies) |
| — | — | Configuration Management (8) | Git repository |

---

## IEC 62304 safety classes

Our products are classified as **Class IIa under EU MDR**, typically mapping to **Class B** (IEC 62304).

| Class | Definition | Documentation depth |
|-------|-----------|-------------------|
| **A** | Software cannot contribute to a hazardous situation | Light — overview design, system test only |
| **B** | Software can contribute to non-serious injury | **Default.** Full architecture, unit+integration+system tests |
| **C** | Software can contribute to serious injury or death | Maximum — detailed design, all test levels, formal review |

The chapter structure is the same for all classes. The depth scales with risk.

### IEC 62304 2nd edition note

ED2 drafts indicate simplification to two Software Rigor Levels (I and II), replacing A/B/C. Until ED2 is published and adopted by regulatory strategy, maintain A/B/C internally and map to SRL I/II for readiness.

---

## 21 CFR Part 11

If operating under FDA expectations, electronic records and signatures used to satisfy regulatory requirements may fall under Part 11. This does not require a Part 11-certified system.

Signed git commits and tags **can be part of** a Part 11-aligned control set, provided the surrounding controls are defined and maintained:
- Identity management (SSO + MFA)
- Audit trail (git log)
- Validation (tool validation records)
- Record retention (artifact archiving)
- SOPs (documented procedures)

---

## EU AI Act

Key dates:
- **August 2, 2025:** General-purpose AI obligations apply.
- **August 2, 2026:** Full applicability for high-risk AI systems.
- **August 2, 2027:** Extended transition for high-risk AI embedded in regulated products (including medical devices).

If AI tooling contributes to decisions about product safety or quality, document how it is governed. The AI governance page (see `skills/ai-governance.md`) covers this.

---

## What the QMS procedure must cover

One procedure, a few pages. Use `templates/qms_procedure.md` as a starting point.

1. Design control records are maintained as versioned Markdown files in the project repository.
2. Release baselines are identified by signed git tags on protected branches.
3. Approvals are recorded via PR reviews on protected branches, with CODEOWNERS enforcing reviewer assignment by safety class.
4. Verification evidence links to immutable CI artifacts retained for the defined period.
5. AI-assisted documentation is reviewed and approved by the responsible engineer. AI tooling is validated per clause 4.1.6.
6. The system-level hazard inventory is reviewed at each release.

---

## Audit survival guide

An auditor will:
1. Pick a requirement (REQ-ID) and trace it forward to the test that proves it works.
2. Pick a hazard and trace it to the risk control that mitigates it.
3. Check that approvals match the safety class requirements.
4. Verify that release baselines are frozen and tamper-evident.
5. Ask about your change control process.

If the thread is unbroken and the evidence is immutable, you pass. The spec chapter makes this structural — requirement and proof live in the same file.
