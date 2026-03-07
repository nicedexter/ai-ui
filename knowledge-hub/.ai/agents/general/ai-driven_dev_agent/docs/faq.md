# FAQ — Quick Decision Guide

Common questions and fast answers for AI-First Development.

---

## Getting started

**Q: Where do I start?**
A: Read `playbooks/learn-methodology.md`. Then create your first spec chapter with `playbooks/new-chapter.md`.

**Q: Do I still use Jira / Linear?**
A: Yes. The ticket becomes a one-line pointer: `Spec: specs/{domain}/{feature}/`. The board still works for prioritization and sprint management.

**Q: Does every change need a spec chapter?**
A: No. One-line bug fixes need only a commit message referencing the ticket. A chapter is needed when requirements, design, or risk controls are involved.

**Q: What if I'm working on an existing codebase?**
A: Start with the next feature. Create a chapter for it. Don't retrofit everything. Adopt incrementally.

---

## Safety classes

**Q: What safety class should I use?**
A: Default to **Class B** (our products are Class IIa EU MDR). Use Class A only if the feature genuinely cannot contribute to a hazardous situation. Use Class C if serious injury is possible.

**Q: Can I change the safety class mid-development?**
A: Yes. Update the header. If upgrading (A→B or B→C), add the missing documentation depth. Record the change in section 9.

---

## AI usage

**Q: Can AI write requirements?**
A: AI can structure and format. The substance must come from humans. AI does not know what the feature should do.

**Q: What if AI generates incorrect design or code?**
A: That's expected. AI outputs are drafts. The process catches errors through human review + automated checks + evidence retention. You validate the process, not the AI.

**Q: Do I need to capture every AI prompt?**
A: The AI governance page defines what to capture. At minimum: model version, outputs (in git diffs), and tool versions. Prompts can be summarized rather than recorded verbatim.

---

## Process

**Q: How long does a chapter take?**
A: Depends on scope and safety class. A Class A internal utility can go from draft to released in a day. A Class B feature typically takes a sprint. Focus on the gates, not the clock.

**Q: What if requirements change after I've started building?**
A: Gate regression. The chapter returns to `requirements-stable`. Change is recorded in section 9. See `playbooks/change-control.md`.

**Q: Who approves what?**
A: Safety class determines approval:
- Class A: Engineer + peer
- Class B: Peer + tech lead
- Class C: Formal design review panel

**Q: What's the hotfix process?**
A: Fix first. Document within 48 hours. See `playbooks/hotfix.md`.

---

## Compliance

**Q: Will this pass an ISO 13485 audit?**
A: Yes, if you follow the process. The spec chapter maps to all design control elements. The SOP (see `templates/qms_procedure.md`) documents how. Auditors trace requirements to evidence — it's all in the same file.

**Q: Do we need Word documents or PDF signatures?**
A: No. IEC 62304 does not prescribe format. Markdown in Git with PR approvals is fine, provided your SOP defines it.

**Q: What about 21 CFR Part 11?**
A: Signed git commits and tags can be part of a Part 11-aligned control set, provided surrounding controls (identity management, audit trail, retention, SOPs) are defined.

**Q: How do I present the Design History File (DHF) to an auditor?**
A: The signed git tag is your frozen DHF. Check out the tag (`git checkout v1.0.0`) and the auditor sees every spec chapter, hazard inventory, and verification evidence as it existed at release. For convenience, you can generate a static export (PDF or HTML) from the tagged commit, but the tag itself is the controlled record.

**Q: What about CAPA (Corrective and Preventive Action)?**
A: CAPA follows your organization's QMS procedure. When a CAPA triggers a software change, the change enters this framework normally: update or create the relevant spec chapter, go through the gates, update the hazard inventory if needed. The CAPA record in your QMS references the spec chapter and its release tag as the evidence of corrective action.

---

## Quick decisions

| Situation | Decision |
|-----------|----------|
| Small bug fix, no design change | Commit + ticket reference. No chapter. |
| Bug reveals design flaw | Update existing chapter, then fix code. |
| New feature | New spec chapter (Class B default). |
| Meeting produced requirements | Run meeting-to-specs playbook. |
| Requirements changed mid-sprint | Gate regression. See change-control playbook. |
| Production emergency | Hotfix playbook. Fix first, document within 48h. |
| Feature abandoned | Mark chapter as `de-scoped` with decision record. |
| Not sure about safety class | Default to Class B. Consult tech lead. |
