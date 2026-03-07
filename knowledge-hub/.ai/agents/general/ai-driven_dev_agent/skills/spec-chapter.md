# Skill: Spec Chapter

The spec chapter is the core unit of work in AI-First Development. One chapter per feature. It replaces separate specs, tickets, design docs, test plans, and test reports.

---

## Structure (9 sections)

```markdown
# UR-{DOMAIN}-{NNN}: {Feature Name}
Status: {status} | Safety: Class {A|B|C} | Version: {X.Y}

## 1. Requirements
## 2. Risk Controls
## 3. Design
## 4. Verification
## 5. Validation
## 6. Operational Considerations
## 7. Security and Privacy
## 8. Approval
## 9. Change History
```

### Section ownership

| Section | Written by | When |
|---------|-----------|------|
| 1. Requirements | Humans (BA, Product) | First — this is the hard thinking |
| 2. Risk Controls | Humans, refined with AI | With or immediately after section 1 |
| 3. Design | AI generates, human reviews | After requirements-stable |
| 4. Verification | AI generates evidence, human reviews | After code is built |
| 5. Validation | Humans conduct, AI assists documentation | After verification passes |
| 6. Operational | Human + AI | Scaled by risk — brief for simple features |
| 7. Security | Human + AI | Scaled by risk — brief for internal features |
| 8. Approval | Human only | When all prior sections are complete |
| 9. Change History | Git + AI summary | Ongoing — maintained automatically |

---

## Status gates

The `Status:` field in the header is the single source of truth.

**Linear progression:**
`draft` → `requirements-stable` → `ready-for-build` → `implementing` → `verified` → `validated` → `approved` → `released`

**Non-linear states (can enter from any point):**
- `blocked` — Waiting on external dependency. Record reason, owner, next check date.
- `de-scoped` — Explicitly abandoned. Decision record required. Hazard inventory impact assessed.

**Gate regression:** If requirements change after `ready-for-build`, the chapter returns to `requirements-stable`. Change is recorded in section 9. Impacted sections (design, verification) are re-evaluated.

---

## Depth by safety class

| Section | Class A | Class B | Class C |
|---------|---------|---------|---------|
| 1. Requirements | Full | Full | Full |
| 2. Risk Controls | Full | Full | Full |
| 3. Design | Overview only | Architecture required | Architecture + detailed design |
| 4. Verification | System test only | Unit + integration + system | All levels, formal review |
| 5. Validation | Required | Required | Required + clinical evidence |
| 6. Operational | Brief | Required | Required |
| 7. Security | Brief | Required where applicable | Required |
| 8. Approval | Engineer sign-off | Peer + tech lead | Formal design review, named panel |
| 9. Change History | Required | Required | Required + impact analysis |

---

## Directory structure

Every feature chapter is a folder. Shared context uses an underscore prefix.

```
specs/
├── README.md                        ← Index: all domains, overall status
├── hazard_inventory.md              ← System-level risks
├── {domain}/
│   ├── README.md                    ← Domain index: features, status, ownership
│   ├── _requirements.md             ← Shared domain requirements (underscore = shared)
│   ├── _decisions.md                ← Shared design decisions
│   ├── _CHANGELOG.md                ← Domain changelog
│   ├── {feature}/                   ← Feature chapter (folder = feature)
│   │   ├── README.md                ← Main chapter (sections 1-2, 8-9 always here)
│   │   ├── design.md               ← Section 3 appendix (when large)
│   │   ├── verification.md         ← Section 4 appendix (when large)
│   │   └── validation.md           ← Section 5 appendix (when large)
```

### Three rules

| Rule | Signal |
|------|--------|
| Underscore prefix = shared context | `_requirements.md`, `_decisions.md`, `_CHANGELOG.md` |
| No underscore = feature chapter | `route_optimization/` — always a folder with `README.md` |
| README.md = entry point at every level | GitHub/GitLab auto-renders it when browsing |

### Appendix splitting

When a chapter section grows too large for practical review, add appendix files inside the chapter folder:
- `design.md` — Section 3 detail
- `verification.md` — Section 4 detail
- `validation.md` — Section 5 detail

**Rules:**
- Main chapter (`README.md`) always contains sections 1-2 (requirements, risk) and 8-9 (approval, change history).
- Sections 3-7 can live in appendix files when they grow large.
- Each appendix is linked from the corresponding section header in `README.md`.
- The chapter folder is the unit of work. `README.md` remains the entry point for auditors and AI.

### Shared file promotion

When a shared file outgrows a single document, promote it to a folder:

```
Before:  _requirements.md

After:   _requirements/
         ├── README.md          ← Main requirements document
         ├── regulatory.md      ← Split: regulatory constraints
         └── interfaces.md      ← Split: interface contracts
```

The underscore carries over to the folder. Feature folders never have underscores.

---

## Shared files

Each domain folder contains shared context files (underscore-prefixed):
- `_requirements.md` — Cross-feature requirements for the domain.
- `_decisions.md` — Shared design decisions (technology choices, patterns, dependency governance).
- `_CHANGELOG.md` — Domain-level change log.

Individual chapters reference these but own their feature-specific content in their own sections.

---

## Living document principle

The chapter starts sparse and fills progressively:
1. Section 1 written first (draft status).
2. Section 2 added (moves toward requirements-stable).
3. Sections 3-4 fill as AI implements and humans verify.
4. Section 5 fills during validation.
5. Sections 6-7 are brief unless the feature touches production or user data.
6. Section 8 completes when a human approves.
7. Section 9 is maintained continuously by git.

At release, a signed git tag freezes the chapter. Post-release changes go through the same process.
