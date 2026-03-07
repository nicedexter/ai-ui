# Skill: AI Governance

When AI generates artifacts that feed into the quality system — design docs, test plans, code — governance controls must be in place.

---

## Governance page contents

Every project using AI-First Development should maintain a governance page that defines:

### 1. Approved models and versions
Which AI models are approved for use, who approves new ones, and the criteria for approval.

### 2. Data flow controls
What data flows to the model:
- **No** customer PII
- **No** credentials or secrets
- **No** patient data (unless the model and hosting are cleared for it)
- Document what is sent and what is excluded

### 3. Artifact capture
What is captured for each AI interaction:
- Prompt (or prompt summary)
- Model version
- Tool outputs and diffs
- Where stored, how long retained, how protected

### 4. Evaluation policy
How you confirm AI outputs meet quality expectations:
- Representative sample reviews
- Automated checks (linting, type checking, test coverage)
- Periodic audits of AI-generated content quality

### 5. Update policy
When a model version changes:
- Assess impact on quality-critical outputs
- Re-validate if the change affects quality-critical outputs
- Document the assessment

---

## Tool validation (ISO 13485 clause 4.1.6)

AI tools in the quality-critical path must be validated:

1. **Identify quality-impacting tools**: AI coding agents, CI pipelines, test frameworks, static analysis, document generators, linters.
2. **Define intended use**: What the tool does in your process, what you rely on it for.
3. **Validate proportionally**: A linter needs simple validation. An AI agent generating design docs needs representative output review with documented acceptance criteria.
4. **Change control**: When a model version updates or tool upgrades, assess impact and re-validate if quality-critical outputs are affected.

Keep the validation records. They need to exist, not be elaborate.

---

## Core principle: AI outputs are drafts

The validated control is the **review + automated checks + evidence retention process**, not the model's correctness in isolation.

You validate that your process catches errors — not that the AI never makes them.

This means:
- Every AI-generated artifact is reviewed by a human before it enters the quality system.
- Automated checks (tests, linters, CI) provide a safety net.
- The combination of human review + automated checks + immutable evidence is what you validate.

---

## EU AI Act relevance

Even if you are not building AI-as-a-product, your use of AI in quality-impacting processes will raise questions during audits.

The governance page above covers what auditors will ask:
- What AI do you use?
- What controls are in place?
- How do you know the AI didn't produce incorrect output?
- How do you track changes in AI capabilities?

See `skills/regulatory.md` for EU AI Act timeline.
