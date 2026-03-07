# Skill: Parallel Pipeline

The AI-First Development pipeline runs three phases in parallel on different sprint versions. This eliminates the sequential bottleneck.

---

## The three phases

| Phase | Question | Activities |
|-------|----------|-----------|
| **SPECS** | What do we want to build? | Requirements, risk controls, acceptance criteria |
| **BUILD** | How do we build it? | Design, implementation, code review |
| **VERIFY** | Does it work? | Testing, validation, approval, release |

---

## Staggered execution

|  | Sprint N | Sprint N+1 | Sprint N+2 |
|--|----------|-----------|-----------|
| **SPECS** | v1.0 stable | v1.1 stable | v1.2 stable |
| **BUILD** | — | v1.0 building | v1.1 building |
| **VERIFY** | — | — | v1.0 verifying |

While Sprint N's specs are stable, Sprint N+1's specs are being refined. While N+1 specs stabilize, N+2 is being discovered through meetings and stakeholder conversations.

---

## Why this works now

The sequential dependency still exists — you cannot build what has not been specified. But with AI:
- Meeting notes become structured requirements in **hours**, not weeks.
- Design docs generate from requirements in **minutes**, not days.
- Boilerplate code follows established patterns **instantly**.

The wait time between phases collapses. What used to be sequential becomes overlapping.

---

## Meeting notes → specs flow

Every meeting produces two artifacts:
1. **Raw transcript** — stored in access-controlled location, not the repo.
2. **Sanitized requirements extract** — committed to the repo.

AI processes the transcript:
- Structures requirements using the meeting-to-specs playbook.
- Strips customer names, credentials, incident details, personal/medical context.
- The requirements extract enters spec chapters.

No more lost context. No more "I thought we agreed on X."

---

## Cross-module bundling

For large features spanning multiple modules (e.g., tour planning touching Shifts, Visits, Tours):
1. One shared requirements document captures the full scope (see `skills/spec-chapter.md` — shared files `_requirements.md` and `_decisions.md` per domain).
2. AI generates parallel spec chapters from the same source.
3. Each module gets its own chapter with its own design, verification, and approval.

---

## Sprint ceremony integration

| Ceremony | Pipeline connection |
|----------|-------------------|
| **Planning** | Pull from backlog. Create new chapters (SPECS phase for N+1). Assign BUILD work from stable specs (N). |
| **Standup** | Status from all three phases. SPECS: are requirements stable? BUILD: is design reviewed? VERIFY: are tests passing? |
| **Demo** | Show features from VERIFY phase that reached `validated`. |
| **Retro** | Which phase had bottlenecks? Did gate transitions slow down? What can be improved? |

---

## Capacity distribution

A rough guide for team capacity:

| Phase | Who | Approximate effort |
|-------|-----|-------------------|
| SPECS | BA + Product + QA (acceptance criteria) | 20-30% |
| BUILD | Developer + AI + Tech Lead (review) | 40-50% |
| VERIFY | QA + Developer (evidence) + Tech Lead (approval) | 20-30% |

The exact split depends on team size and product maturity. The point is that all three phases have active work every sprint.
