# Skill: Ticket Management

In AI-First Development, the ticket is a **pointer**, not a **container**. The ticketing system handles queue management; the repository holds the truth.

---

## The pointer model

| | Ticketing system (Jira / Linear) | Repository (spec chapters) |
|---|---|---|
| **Primary role** | Queue management and prioritization | Execution and source of truth |
| **Audience** | Stakeholders, PMs, Support | Developers, AI agents, Auditors |
| **Lifespan** | Transient (Open → Closed) | Permanent (living documentation) |
| **Content** | "Do this thing" + link to spec | "Here is exactly how it works" |

---

## Ticket description

The ticket description becomes one line:

```
Spec: specs/tour_planning/route_optimization/
```

Stop writing requirements inside the ticket description — where they rot, get outdated, and are invisible to AI. Let the ticket point to the repo.

---

## Workflow by feature type

### New features
1. PM creates a ticket: "Tour Planning — Route Optimization."
2. It sits in the backlog. Drag to prioritize.
3. When pulled into the sprint, create the spec chapter in the repo.
4. Paste the link to the chapter in the ticket.
5. Work happens in the Markdown file.
6. When the chapter reaches `approved` and the PR merges, close the Jira ticket.

### Bugs
1. Support creates `BUG-789: "Calendar crashes on Sunday view"`. Screenshots and logs stay in the ticket — that is triage context.
2. Dev picks up the ticket.
3. **Small fix:** Fix it, reference `BUG-789` in the commit message. No spec chapter needed.
4. **Design flaw revealed:** Open the existing spec chapter, add a "Regression Fix" section, fix the spec first, then the code. Link the ticket to the updated chapter.

### Hotfixes (P0)
1. Fix first. Production stability > process.
2. Create or update the spec chapter within 48 hours.
3. Post-incident review confirms chapter, hazard inventory, and tests are current.

---

## Board sync

The chapter's `Status:` field is the source of truth. Sync it to your board via:
- Jira webhook on PR events
- Script that reads chapter headers
- Manual update at standup

The mechanism is your choice. The principle is: the board reflects chapter status, not the other way around.

---

## When to close a ticket

Close the ticket when:
- The chapter reaches `approved` status.
- The PR merging the chapter is completed.
- For bugs: the fix is merged (with or without a chapter, depending on scope).

Do **not** close at `verified` — there are still gates to pass (validated, approved).

---

## What stays in the ticket

- Priority and sprint assignment
- Assignee
- Link to spec chapter
- Triage context for bugs (screenshots, logs, customer reports)
- Transient coordination (blockers, questions that are resolved in-sprint)

---

## What goes in the repo

Everything that matters in six months:
- Requirements, design, risk controls
- Verification evidence
- Validation results
- Approval records
- Change history
