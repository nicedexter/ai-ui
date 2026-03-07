# QMS Procedure: AI-First Development Lifecycle
Document ID: {SOP-NNN} | Version: {X.Y} | Effective date: {date}

<!--
  TEMPLATE: Quality Management System procedure for the spec-chapter workflow

  This is the SOP that tells an auditor how your development process works.
  Adapt to your QMS format. Keep it short — a few pages.
-->

## 1. Purpose

This procedure defines how design control records are created, maintained, reviewed, approved, and released using the AI-First Development methodology.

## 2. Scope

Applies to all software development activities for {product name / all products}. Covers:
- Design input through design transfer (ISO 13485 clause 7.3)
- Software lifecycle activities (IEC 62304)
- Risk management integration (ISO 14971)

## 3. Definitions

| Term | Definition |
|------|-----------|
| Spec chapter | A versioned Markdown file containing requirements, design, verification, validation, and approval for a single feature. |
| Safety class | IEC 62304 classification (A, B, or C) determining documentation depth. |
| Chapter status | The current lifecycle state (draft through released). |
| Hazard inventory | System-level risk management file covering cross-feature hazards. |

## 4. Design control records

Design control records are maintained as versioned Markdown files in the project repository. Each feature is documented in a spec chapter containing:

| Design control element | ISO 13485 clause | Chapter section |
|----------------------|-----------------|-----------------|
| Design Input | 7.3.3 | 1. Requirements |
| Design Output | 7.3.4 | 3. Design |
| Design Verification | 7.3.6 | 4. Verification |
| Design Validation | 7.3.7 | 5. Validation |
| Design Review | 7.3.5 | 8. Approval |
| Design Change | 7.3.9 | 9. Change History |
| Design Transfer | 7.3.8 | Signed git tag |

## 5. Safety classification

Each spec chapter is assigned a safety class per IEC 62304:

| Class | Documentation depth | Approval requirement |
|-------|-------------------|---------------------|
| A | Light (overview design, system test) | Engineer + peer |
| B | Standard (full architecture, unit+integration) | Peer + tech lead |
| C | Full (detailed design, all test levels, formal review) | Design review panel |

Default classification: **Class B** (EU MDR Class IIa).

## 6. Release baselines

Release baselines are identified by signed git tags on protected branches.

- Class B and above: cryptographically signed tags.
- Tags created only from protected branches by authorized releasers (SSO + MFA).
- Branch protection requires: designated reviewers, passing status checks, no force-push.

## 7. Approval mechanism

Approvals are recorded via pull request reviews on protected branches. CODEOWNERS files enforce reviewer assignment by safety class.

## 8. Verification evidence

Verification evidence links to immutable CI artifacts retained for {defined period}. Artifacts include: CI run logs, test reports, coverage reports, static analysis output, SBOM. Archived to {controlled artifact store} with write-once retention.

## 9. AI-assisted documentation

AI-assisted documentation is reviewed and approved by the responsible engineer before use. AI tooling is validated per ISO 13485 clause 4.1.6, with validation records maintained in the AI governance page.

AI outputs are treated as drafts. The validated control is the review + automated checks + evidence retention process.

## 10. Risk management

The system-level hazard inventory is reviewed at each release. Individual chapter risk controls reference the inventory. Production incidents, CAPA inputs, and vulnerability advisories are reviewed for risk impact.

## 11. Change control

When requirements change after a chapter has passed `ready-for-build`:
1. Chapter regresses to `requirements-stable`.
2. Change is recorded in section 9 (change history).
3. Impacted sections are re-evaluated.
4. Design review re-approval is required before implementation resumes.

## 12. Records

| Record | Location | Retention |
|--------|----------|-----------|
| Spec chapters | Git repository | Permanent |
| CI artifacts | {Artifact store} | {Per retention policy} |
| Release tags | Git repository | Permanent |
| AI governance | Git repository | Permanent |
| Meeting notes | Git repository | Permanent |
| Raw transcripts | {Controlled storage} | {Per retention policy} |

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Quality Manager | | | |
| Engineering Lead | | | |
| Regulatory Affairs | | | |
