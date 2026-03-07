# AI-First Development Agent

An AI agent framework that operationalizes the AI-First Development methodology into actionable skills, playbooks, and templates.

## What this is

This is a file-based AI agent framework — modeled after the `.ai/` pattern — that helps teams adopt and execute AI-First Development. Copy this folder into any project's `.ai/` directory. Any AI tool that reads files (Claude Code, Cursor, etc.) can use it immediately.

## How it works

1. You describe what you need.
2. AI reads `AGENT.md` (the router).
3. The router loads the right skill, playbook, or template.
4. AI guides the work.

## Structure

```
ai-driven_dev_agent/
├── AGENT.md              ← Start here. Smart router for all workflows.
├── README.md             ← You are here.
├── skills/               ← Reference knowledge (how things work)
│   ├── spec-chapter.md       Structure and lifecycle of spec chapters
│   ├── requirements.md       Writing requirements (section 1)
│   ├── risk-controls.md      Risk management (section 2)
│   ├── verification.md       Verification evidence (section 4)
│   ├── validation.md         Validation testing (section 5)
│   ├── regulatory.md         ISO 13485, IEC 62304, EU MDR, EU AI Act
│   ├── ticket-management.md  Ticket-as-pointer model
│   ├── ai-governance.md      AI tool governance and validation
│   ├── roles.md              What each role does and when
│   ├── approval-release.md   Approval mechanisms and release process
│   └── parallel-pipeline.md  Three-phase parallel pipeline
├── playbooks/            ← Step-by-step workflows (what to do)
│   ├── new-chapter.md        Create a new spec chapter
│   ├── meeting-to-specs.md   Process meeting notes into specs
│   ├── implement-chapter.md  Build from a spec chapter
│   ├── verify-chapter.md     Complete verification evidence
│   ├── validate-chapter.md   Validate on representative system
│   ├── approve-release.md    Approve and create release tag
│   ├── hotfix.md             P0 emergency handling
│   ├── bug-fix.md            Bug triage and fix
│   ├── change-control.md     Handle requirement changes
│   └── learn-methodology.md  Interactive learning guide
├── templates/            ← Starting points (fill and use)
│   ├── spec_chapter.md       Full 9-section template (Class B)
│   ├── spec_chapter_minimal.md  Lightweight template (Class A)
│   ├── hazard_inventory.md   System-level risk file
│   ├── meeting_notes.md      Structured meeting notes
│   ├── release_checklist.md  Release packaging checklist
│   ├── ai_governance.md      AI governance page
│   └── qms_procedure.md      QMS SOP template
└── docs/                 ← Documentation
    ├── faq.md                Quick decision guide
    ├── quick-reference.md    One-page cheat sheet
    ├── cursor_setup_en.md    Cursor IDE setup (English)
    └── cursor_setup_fr.md    Cursor IDE setup (French)
```

## Design principles

- **File-based.** No hidden state. Everything is version-controlled Markdown.
- **Agent-agnostic.** Works with Claude Code, Cursor, or any AI that reads files.
- **Self-contained.** Copy the folder. It works immediately.
- **Observable.** Every decision traces to a file the AI read.
- **Progressive disclosure.** Skills load on demand. The router keeps context focused.

## Getting started

1. Copy this folder to your project's `.ai/` directory.
2. Ask your AI assistant: "Help me create a spec chapter for {feature}."
3. The router picks `playbooks/new-chapter.md` and guides you through.

Or start learning: ask "Explain AI-First Development to me" and the router loads `playbooks/learn-methodology.md`.

For Cursor IDE setup (including PDF/Word/Excel reading), see `docs/cursor_setup_en.md` (or `docs/cursor_setup_fr.md` for French).

## Customizing this framework

> **This framework is a starting point, not a rigid prescription.** Every playbook, skill, template, and convention can be adapted to match your team's needs.

Load the agent and tell it what you'd like to change:
- *"Our risk management process is different — help me adapt"*
- *"I want a playbook for design reviews"*
- *"We don't need Class C — simplify the templates"*
- *"Help me adapt this framework for our company"*

All customizations use versioned files, so nothing is lost. The agent will help you create or modify the right files.

## Reference

The full methodology is defined in the project's training materials:
`.ai/training/ai-driven_development/README.md`

This path is relative to the repository root. This agent framework operationalizes that document. When in doubt, the reference document is authoritative.

---

(c) 2026 AI Swiss. All rights reserved. This training material may not be reproduced or distributed without explicit written permission from AI Swiss.
