# Playbook: Learn the Methodology

An interactive guide for anyone learning AI-First Development. Start here if you're new.

---

## Start with the "why"

AI-First Development solves two competing problems:
1. **Speed:** Teams build sequentially when they should build in parallel.
2. **Quality:** Without clear requirements, teams build the wrong thing twice.

The resolution: change the process so clarity arrives faster and fewer intermediate artifacts stand between intent and delivery.

---

## The three core ideas

### 1. The ticket is dead (as a container)

Tickets used to hold requirements, estimation, tracking, accountability, and verification all in one. AI reads specs directly — it doesn't need the intermediate translation.

**The ticket becomes a pointer:** `Spec: specs/{domain}/{feature}/`

Tickets manage the queue (prioritization, backlog, boards). Spec chapters hold the truth.

**Read more:** `skills/ticket-management.md`

### 2. The spec chapter is the unit of work

One living Markdown file per feature, with 9 sections:

| Section | Purpose | Who |
|---------|---------|-----|
| 1. Requirements | What it must do | Humans |
| 2. Risk Controls | What could go wrong | Humans + AI |
| 3. Design | How it's built | AI generates, humans review |
| 4. Verification | Proof it works | AI generates evidence, humans review |
| 5. Validation | Proof it's the right thing | Humans conduct |
| 6. Operational | Logging, rollout, alerting | Scaled by risk |
| 7. Security | Data, threats, dependencies | Scaled by risk |
| 8. Approval | Human sign-off | Humans only |
| 9. Change History | What changed and why | Git + AI |

**Read more:** `skills/spec-chapter.md`

### 3. Three phases run in parallel

| Sprint N | Sprint N+1 | Sprint N+2 |
|----------|-----------|-----------|
| SPECS v1.0 stable | SPECS v1.1 stable | SPECS v1.2 stable |
| — | BUILD v1.0 | BUILD v1.1 |
| — | — | VERIFY v1.0 |

AI collapses the time between phases. Meeting notes become specs in hours. Design generates in minutes.

**Read more:** `skills/parallel-pipeline.md`

---

## Learn by role

Pick your role to see what changes for you:

| Role | Key change | Skill |
|------|-----------|-------|
| **BA / Product** | Focus on requirements + risk, AI generates the rest | `skills/roles.md` → BA section |
| **Developer** | Check chapter status, review AI output, PR includes code + chapter | `skills/roles.md` → Developer section |
| **QA** | Define "correct" early, validate late | `skills/roles.md` → QA section |
| **Tech Lead** | Define constraints, gate chapters at ready-for-build | `skills/roles.md` → Tech Lead section |
| **PM** | Board still works — tickets point to chapters | `skills/roles.md` → PM section |

---

## Learn by workflow

Pick the workflow you'll use most:

| I want to... | Start here |
|--------------|-----------|
| Create a new feature | `playbooks/new-chapter.md` |
| Process a meeting into specs | `playbooks/meeting-to-specs.md` |
| Build from a spec | `playbooks/implement-chapter.md` |
| Verify my work | `playbooks/verify-chapter.md` |
| Validate on a real system | `playbooks/validate-chapter.md` |
| Approve and ship | `playbooks/approve-release.md` |
| Fix a bug | `playbooks/bug-fix.md` |
| Handle a P0 emergency | `playbooks/hotfix.md` |
| Handle requirement changes | `playbooks/change-control.md` |

---

## Learn the regulatory foundation

The methodology is designed for ISO 13485 / IEC 62304 compliance:
- One spec chapter maps to all design control elements
- Safety class determines documentation depth
- Git provides version control, approval records, change history
- Auditors trace requirements → evidence (it's all in the same file)

**Read more:** `skills/regulatory.md`

---

## Common questions

**Q: Do I still use Jira?**
A: Yes. Jira manages the queue. The ticket becomes a one-line pointer to the spec chapter.

**Q: What if I'm working on an existing codebase?**
A: Start with the next feature. Create a spec chapter for it. Don't try to retrofit everything at once.

**Q: Does every change need a spec chapter?**
A: No. One-line bug fixes just need a commit message referencing the ticket. A spec chapter is needed when requirements, design, or risk controls are involved.

**Q: What safety class should I use?**
A: Default to Class B. Downgrade to A only if the feature genuinely cannot contribute to a hazardous situation. Upgrade to C if serious injury is possible.

**Q: Can AI write requirements?**
A: AI can help structure and format. The substance — what the feature must do — comes from humans.

---

## Reference

The full methodology is defined in:
`.ai/training/ai-driven_development/README.md` (relative to repo root)

When in doubt, read the reference document.
