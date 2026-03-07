# UR-{DOMAIN}-{NNN}: {Feature Name}
Status: draft | Safety: Class B | Version: 0.1

<!--
  TEMPLATE: Full spec chapter (Class B default)

  Instructions:
  1. Replace {DOMAIN}, {NNN}, and {Feature Name} in the header.
  2. Fill sections in order: 1 → 2 → (AI generates 3) → (AI generates 4) → 5 → 6-7 → 8 → 9.
  3. Delete this comment block when the chapter is started.
  4. Flag unknowns with [NEEDS CLARIFICATION: reason].
-->

## 1. Requirements

<!--
  What the feature must do. Written by humans.
  Each requirement gets a stable ID: REQ-{DOMAIN}-{NNN}.
  Include acceptance criteria (measurable, testable).
-->

### User stories

As a {role}, I want {capability} so that {benefit}.

### Requirements

| ID | Requirement | Acceptance criterion | Priority |
|----|-------------|---------------------|----------|
| REQ-{DOMAIN}-001 | {What the system must do} | {Measurable pass/fail criterion} | Must |
| REQ-{DOMAIN}-002 | | | |

### Constraints

- {Technical constraints, regulatory requirements, dependencies}

## 2. Risk Controls

<!--
  Hazards, controls, residual risk. References hazard_inventory.md.
  Required by ISO 14971. Written by humans, refined with AI.
-->

### Feature-level hazards

| Hazard | Severity | Probability | Risk Control | Residual Risk |
|--------|----------|-------------|--------------|---------------|
| {What could go wrong} | {Low/Moderate/High} | {Low/Moderate/High} | {How it's prevented} | {Risk after control} |

### System-level references

See `../../hazard_inventory.md`: {HAZ-SYS-NNN references, if applicable}

## 3. Design

<!--
  AI generates from sections 1-2. Human reviews.
  Include: architecture, component boundaries, API contracts,
  dependencies (SOUP with versions and known anomalies).
-->

{AI generates this section after requirements are stable.}

## 4. Verification

<!--
  Evidence that design meets requirements.
  AI generates from test results. Human reviews.
  Links must point to IMMUTABLE CI artifacts (not expiring UI pages).
-->

### Test summary

| Test suite | Tests | Pass | Fail | Coverage |
|-----------|-------|------|------|----------|
| Unit | | | | |
| Integration | | | | |
| System | | | | |

### CI evidence

- **Run ID:** {link to archived artifact}
- **Commit:** {hash}
- **JUnit report:** {link}
- **Coverage report:** {link}
- **Static analysis:** {link} — {findings summary}

### Code review

- **PR:** #{number}
- **Reviewers:** {names}
- **Date:** {date}
- **Decision:** {Approved / Approved with conditions}

### Traceability

| Requirement | Test(s) | Result |
|------------|---------|--------|
| REQ-{DOMAIN}-001 | {test name} | {Pass/Fail} |
| REQ-{DOMAIN}-002 | {test name} | {Pass/Fail} |

## 5. Validation

<!--
  System-level testing on representative product.
  Conducted by humans, documented with AI assistance.
-->

### Environment

- **System:** {version, configuration}
- **Test data:** {description}

### Validation results

| Test | Acceptance criterion | Result | Evidence |
|------|---------------------|--------|----------|
| {Test description} | REQ-{DOMAIN}-{NNN} | {Pass/Fail} | {link/reference} |

### Conclusion

{Summary. Validated by: Name, Date.}

## 6. Operational Considerations

<!-- Brief for simple features. Required for anything in production. -->

- **Logging:** {What is logged, where}
- **Monitoring:** {Metrics, alerting thresholds}
- **Rollout/rollback:** {Deployment strategy}
- **Migrations:** {Data migrations, backward compatibility}

## 7. Security and Privacy

<!-- Brief for internal features. Required for anything user-facing. -->

- **Data classification:** {What data, sensitivity level}
- **Threat model:** {Key threats considered}
- **Dependencies:** {SBOM reference, known vulnerabilities}
- **Abuse cases:** {Scenarios considered}

## 8. Approval

<!-- Human sign-off. Mechanism defined by safety class. -->

| Role | Name | Date | Decision |
|------|------|------|----------|
| {Engineer} | | | |
| {Tech Lead} | | | |

### Design review

- **PR:** #{number}
- **Date:** {date}
- **Decision:** {Approved}
- **Open items:** {None / list}

## 9. Change History

<!-- Maintained by git, summarized by AI. -->

| Version | Date | Change | Impact | Author |
|---------|------|--------|--------|--------|
| 0.1 | {date} | Initial draft | — | {author} |
