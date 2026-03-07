# AI-First Development — Quick Reference

One-page cheat sheet. Print this. Pin it.

---

## The model

```
Tickets manage the queue.    Spec chapters hold the truth.
Jira/Linear = pointer        Repository = container
```

## The spec chapter (9 sections)

```
# UR-{DOMAIN}-{NNN}: Feature Name
Status: {gate} | Safety: Class {A|B|C} | Version: X.Y

§1 Requirements      ← Humans write (REQ-IDs, acceptance criteria)
§2 Risk Controls     ← Humans write (hazards, controls, ISO 14971)
§3 Design            ← AI generates, humans review
§4 Verification      ← AI generates evidence, humans review (immutable CI links)
§5 Validation        ← Humans conduct on representative system
§6 Operational       ← Logging, rollout, monitoring (scaled by risk)
§7 Security          ← Data, threats, SBOM (scaled by risk)
§8 Approval          ← Human sign-off (per safety class)
§9 Change History    ← Git + AI summary
```

## Status gates

```
draft → requirements-stable → ready-for-build → implementing → verified → validated → approved → released
                                                                                        ↑
Non-linear: blocked, de-scoped (from any state)                                  close ticket here
Gate regression: requirements change after ready-for-build → back to requirements-stable
```

## IDs

```
UR-TOUR-001     Chapter-level (user requirement)
REQ-TOUR-001    Individual requirement (tests reference this)
HAZ-SYS-001     System-level hazard
```

## Parallel pipeline

```
         Sprint N        Sprint N+1       Sprint N+2
SPECS    v1.0 stable     v1.1 stable      v1.2 stable
BUILD    —               v1.0 building    v1.1 building
VERIFY   —               —                v1.0 verifying
```

## Safety class depth

```
         Class A (no injury)    Class B (default)       Class C (serious)
Design   Overview               Architecture required   Architecture + detail
Verify   System test only       Unit+integ+system       All + formal review
Approve  Engineer + peer        Peer + tech lead        Formal review panel
```

## Role cheat sheet

```
BA/Product:   Write §1-2. Review §3. Produce clarity.
Developer:    ready-for-build = go. Review AI code. PR = code + chapter.
QA:           Define "correct" early (§1). Validate late (§5).
Tech Lead:    Gate at ready-for-build. Review integration. Guard architecture.
PM:           Board = pointers. Standup = chapter status. Demo = validated features.
```

## Sprint ceremonies

```
Planning  → Create chapters, BA starts §1-2
Standup   → Report chapter status, surface gate failures
Demo      → Show validated features (chapter = demo script)
Retro     → Review gate bottlenecks
```

## File structure

```
specs/
├── README.md                    ← Index: all domains
├── hazard_inventory.md          ← System-level risks
├── {domain}/
│   ├── README.md                ← Domain index: features, status
│   ├── _requirements.md         ← Shared (underscore = shared)
│   ├── _decisions.md            ← Shared design decisions
│   ├── _CHANGELOG.md            ← Shared
│   ├── {feature}/               ← Feature chapter (folder = feature)
│   │   ├── README.md            ← Main chapter (§1-2, §8-9)
│   │   ├── design.md            ← §3 appendix (when large)
│   │   ├── verification.md      ← §4 appendix (when large)
│   │   └── validation.md        ← §5 appendix (when large)

Rules: _ prefix = shared | no prefix = feature | README.md = entry point
Promotion: _requirements.md → _requirements/README.md + splits
```

## Quick decisions

```
Small bug, no design change  → Commit + ticket ref. No chapter.
Bug reveals design flaw      → Update chapter, then fix code.
New feature                  → New chapter (Class B default).
Requirements changed         → Gate regression to requirements-stable.
Production emergency         → Fix first, chapter within 48h.
Feature abandoned            → de-scoped status + decision record.
```

## Reference

Full methodology: `.ai/training/ai-driven_development/README.md` (relative to repo root)
Agent framework: `.ai/agents/general/ai-driven_dev_agent/AGENT.md`
