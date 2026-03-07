# Skill: Roles in AI-First Development

Each role's workflow changes with AI-First Development. This skill describes what each role does, when, and how the spec chapter fits their daily work.

---

## Product / Business Analyst

**Core responsibility:** Sections 1 and 2 (requirements + risk controls).

**Before:** Write full tickets with acceptance criteria, one at a time. Wait for clarifications. Rewrite when requirements change.

**Now:** Describe intent in spec chapters. Focus on requirements and risk. AI generates everything downstream. Review what AI produces instead of writing from scratch.

**Daily workflow:**
1. Stakeholder conversations → capture in meeting notes template.
2. AI processes meeting notes into structured requirements.
3. Write/refine section 1 of spec chapters.
4. Collaborate with QA on acceptance criteria.
5. Review AI-generated design (section 3) for intent alignment.

**The shift:** From producing artifacts to producing clarity.

---

## Developer

**Core responsibility:** Review AI-generated code and chapter updates. Ensure integration correctness.

**Before:** Wait for ticket. Implement from scratch. Write tests after. Document retroactively.

**Now:**
1. Check the chapter's `Status:` field. **`ready-for-build` means go.**
2. AI writes code from the spec.
3. Review AI output for correctness and integration.
4. Your PR includes the code **and** the updated chapter — section 4 (verification) with CI artifact links at minimum.

**The deliverable:** A PR that contains code + updated spec chapter with verification evidence.

**The shift:** From writing code to verifying code.

---

## QA / Tester

**Core responsibility:** Define "correct" early, validate late.

**Before:** Write test cases after development is done. Execute manually. File bugs in a separate system.

**Now — two distinct moments:**

### Early (before code)
Define acceptance criteria and test scenarios in section 1 alongside requirements. This is what "correct" looks like. Work with BA to make criteria measurable and testable.

### Late (after verification)
Validate on a representative system. Confirm usability. Fill section 5 with evidence. Both moments live in the spec chapter, not a separate tool.

**The shift:** From writing tests to defining what "correct" means.

---

## Tech Lead / Architect

**Core responsibility:** Define constraints. Review integration. Guard architecture.

**Before:** Review code line by line. Unblock developers. Maintain architecture documentation separately.

**Now:**
1. Define architectural decisions in spec chapters (section 3).
2. AI respects them during implementation.
3. Review integration points and cross-module coherence.
4. The architecture doc and the implementation doc are the same file.
5. Gate chapters at `ready-for-build` — this is your quality gate.

**The shift:** From reviewing details to defining constraints.

---

## Project Manager

**Core responsibility:** Queue management. Sprint flow. Stakeholder visibility.

**Before:** Track ticket status on a board. Estimate velocity. Run standups around blockers.

**Now:**
1. The board still exists — tickets are pointers to spec chapters.
2. Drag to prioritize, pull into sprints, close when done.
3. Progress = chapter status + test results (not ticket description length).
4. Sync chapter status to the board (webhook, script, or manual at standup).

### Sprint ceremonies

| Ceremony | What happens with chapters |
|----------|--------------------------|
| **Planning** | Pull tickets into sprint. Create spec chapters for new features. BA starts sections 1-2. |
| **Standup** | Report chapter status (`implementing`, `verified`, `blocked`). Blockers surface as gate failures. |
| **Demo** | Show features whose chapters have reached `validated`. The chapter *is* the demo script. |
| **Retro** | Review what slowed chapters through gates. Process improvements go into playbook updates. |

**The shift:** From tracking artifacts to tracking outcomes.

---

## Cross-role interactions

| Phase | BA | Developer | QA | Tech Lead | PM |
|-------|----|-----------|----|-----------|-----|
| Requirements (§1-2) | Writes | Reviews constraints | Defines acceptance criteria | Reviews feasibility | Prioritizes |
| Design (§3) | Reviews intent | Reviews code implications | — | Approves architecture | — |
| Build | — | Reviews AI output | — | Reviews integration | Tracks status |
| Verification (§4) | — | Completes evidence | Reviews test adequacy | Reviews coverage | — |
| Validation (§5) | Confirms intent met | — | Conducts testing | Reviews results | Uses for demo |
| Approval (§8) | — | Peer review (all classes) | — | Signs (Class B/C) | — |

Approval depth by safety class:
- **Class A:** Engineer self-review + one peer PR approval.
- **Class B:** Peer PR approval + tech lead or designated reviewer.
- **Class C:** Formal design review meeting with named panel + PR approval.
