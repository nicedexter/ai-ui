# Hazard Inventory
Version: {X.Y} | Last reviewed: {date} | Next review: {release or date}

<!--
  TEMPLATE: System-level hazard inventory

  This file captures hazards that span features — system-wide failure modes,
  cross-module data integrity issues, shared dependency vulnerabilities.

  Individual chapters reference this file and add feature-specific hazards locally.
  Reviewed at each release. Updated when production incidents, CAPA inputs,
  or new chapters introduce system-level risks.
-->

## Review history

| Date | Reviewer | Trigger | Outcome |
|------|----------|---------|---------|
| {date} | {name} | {Release vX.Y / Incident / CAPA} | {Hazards added/updated/confirmed current} |

## System-level hazards

### HAZ-SYS-001: {Hazard title}

- **Description:** {What could go wrong at system level}
- **Affected chapters:** UR-{DOMAIN}-{NNN}, UR-{DOMAIN}-{NNN}
- **Severity:** {Low / Moderate / High / Critical}
- **Probability:** {Low / Moderate / High}
- **Risk control:** {How it's prevented or mitigated}
- **Residual risk:** {Risk after control}
- **Verification:** {How the control is tested}

### HAZ-SYS-002: {Hazard title}

- **Description:**
- **Affected chapters:**
- **Severity:**
- **Probability:**
- **Risk control:**
- **Residual risk:**
- **Verification:**

## Cross-cutting concerns

<!--
  Hazards from shared infrastructure, dependencies, or architectural decisions
  that affect multiple features.
-->

### Shared dependencies

| Dependency | Version | Known anomalies | Affected chapters |
|-----------|---------|----------------|-------------------|
| {library/service} | {version} | {known issues} | {chapter references} |

### Infrastructure risks

| Risk | Control | Status |
|------|---------|--------|
| {Database failure} | {Replication, backups, failover} | {Verified / Needs review} |

## Inputs

Sources that feed this inventory:
- Production incidents and post-incident reviews
- Support escalations
- Vulnerability advisories (dependencies, infrastructure)
- CAPA (Corrective and Preventive Action) outputs
- New spec chapters introducing system-level risks
- Regulatory changes affecting risk assessment
