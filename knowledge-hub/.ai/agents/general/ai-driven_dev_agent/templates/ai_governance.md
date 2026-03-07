# AI Governance
Version: {X.Y} | Last reviewed: {date} | Owner: {name/role}

<!--
  TEMPLATE: AI governance page

  Required when AI generates artifacts that feed into the quality system.
  Answers the auditor question: "How do you know the AI didn't produce
  incorrect output?"
-->

## Approved models

| Model | Version | Approved by | Date | Intended use |
|-------|---------|------------|------|-------------|
| {e.g., Claude} | {version/ID} | {name} | {date} | {Code generation, design docs, test plans} |

### Approval criteria for new models
{Define what a model must meet to be approved: capability benchmarks, security review, data handling assessment.}

## Data flow controls

### What is sent to AI models
- Source code (repository content)
- Spec chapter content
- Meeting notes (sanitized — see below)

### What is never sent
- Customer PII
- Credentials, secrets, API keys
- Patient data
- Production database contents
- {Add project-specific exclusions}

### Meeting transcript handling
Raw transcripts are processed to strip customer names, credentials, incident details, and personal/medical context before any content enters the repository or AI context.

## Artifact capture

| What | Where stored | Retention |
|------|-------------|-----------|
| AI prompts (or summaries) | {location} | {period} |
| Model version used | {captured in CI logs / git metadata} | {period} |
| AI-generated outputs (diffs) | Git history | Permanent |
| Tool versions | {CI configuration, lock files} | Permanent |

## Evaluation policy

### Ongoing quality checks
- All AI-generated artifacts are reviewed by a human before entering the quality system.
- Automated checks (tests, linters, type checking) provide a safety net.
- {Frequency} periodic audits of AI-generated content quality.

### Representative sample reviews
{Define how you sample and review AI outputs: quarterly review of N design docs, review of AI-generated tests for coverage adequacy, etc.}

## Update policy

When a model version changes or a tool upgrades:
1. Assess impact on quality-critical outputs.
2. If quality-critical outputs may be affected, re-validate:
   - Run representative sample through new version.
   - Compare output quality.
   - Document assessment.
3. Update this governance page.
4. Notify team.

## Tool validation records

Per ISO 13485 clause 4.1.6:

| Tool | Intended use | Validation method | Last validated | Next review |
|------|-------------|------------------|----------------|-------------|
| {AI coding agent} | Code and test generation | Representative output review | {date} | {date} |
| {CI pipeline} | Test execution, artifact archival | Verified on known-good/bad inputs | {date} | {date} |
| {Static analysis} | Code quality checks | Confirmed detection of known issues | {date} | {date} |

## Core principle

> AI outputs are treated as **drafts**. The validated control is the **review + automated checks + evidence retention process**, not the model's correctness in isolation. We validate that our process catches errors — not that the AI never makes them.
