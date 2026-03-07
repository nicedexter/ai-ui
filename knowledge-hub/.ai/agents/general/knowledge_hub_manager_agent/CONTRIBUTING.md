# Contributing to the Knowledge Hub

> **First reflex: talk to the agent.** Whether you need to spec a feature, process customer feedback, set up a project, or just don't know where something goes -- load `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md` in your AI tool and start a conversation. It knows the conventions and will work through it with you.
>
> **This includes adapting the framework itself.** If a convention doesn't fit your team, a playbook is missing, or a process feels wrong -- load the agent and discuss it. It can help you create new playbooks, modify skills, update conventions, or reshape any part of the framework to match your needs.

This document describes how we organize and collaborate in this repository. The conventions are simple by design -- follow them consistently and the hub scales effortlessly.

## Core Principles

- **Every meaningful entity lives in its own folder** with a clear name and, ideally, a README.
- **Traceability matters.** Ticket IDs ([TICKET-ID], [EPIC-ID]) connect hub content to your issue tracker. Don't rename existing ticket folders without considering traceability.
- **The spec pipeline is the backbone.** Requirements -> Functional Spec -> Design -> Ticket Breakdown -> Validation Plan. Follow it.

## Hub Structure

```
knowledge-hub/
├── projects/                   # All work: features, bugs, improvements
│   └── {domain}/{feature}/     # e.g., billing/invoice-export/
│       ├── requirements/       #   requirements.md, functional_spec.md
│       ├── designs/            #   Architecture and model designs
│       ├── tickets/            #   FS.N.COMPONENT_description.md
│       ├── vp/                 #   Validation/test plans
│       └── meetings-notes/     #   Project-specific meeting notes
├── knowledge/                  # Shared reference, glossary, feedback
│   ├── product_overview/       #   Product screenshots and overview
│   └── feedback/               #   Raw customer feedback by customer
├── workspaces/                 # Personal spaces
│   └── firstname_lastname/
└── .ai/                        # AI agent frameworks (read-only)
```

## Naming Conventions

| Entity | Pattern | Example |
|--------|---------|---------|
| Project folder | `{domain}/{feature}` (lowercase, hyphens) | `billing/invoice-export` |
| Person folder | `firstname_lastname` | `charles-edouard_bardyn` |
| Meeting folder | `YYYY-MM-DD_description` | `2026-02-19_sprint-review` |
| Requirement doc | `requirements.md` | -- |
| Functional spec | `functional_spec.md` | -- |
| Ticket breakdown | `FS.N.COMPONENT_description.md` | `FS.3.WEB.update_create_visit_ui.md` |
| Validation plan | `descriptive-name-test-plan.md` | `fs1-charge-item-converter-test-plan.md` |
| AI resource | `name_vN.md` | `spec-feature_v1.md` |

### Component prefixes in tickets

| Prefix | Component |
|--------|-----------|
| `BE` | Backend service |
| `WEB` | [Web Frontend] |
| `APP` | [Mobile App] |
| `HUB` | [Support Hub] |
| `LIB` | [Shared Library] |

## The Spec Pipeline

The standard flow for feature work:

```
1. Requirements (requirements/requirements.md)
   What the user or business needs

2. Functional Specification (requirements/functional_spec.md)
   How the system should behave to meet those needs

3. Design (designs/*.md)
   Technical approach, data models, API contracts

4. Ticket Breakdown (tickets/FS.N.COMPONENT_description.md)
   Individual implementation tickets, one per component/task

5. Validation Plan (vp/*-test-plan.md)
   Test cases to verify the implementation
```

Not every project needs all five stages. Simpler improvements might go straight from requirements to ticket breakdown. Use judgment.

## Meeting Notes

### Where meetings go

| Scope | Location |
|-------|----------|
| Personal meetings and calls | `workspaces/{you}/meeting_notes/` |
| Project-specific meetings | Inside the project folder as `meetings-notes/` |

### Meeting folder structure

```
YYYY-MM-DD_description/
  summary.md                     Structured summary
  transcript.md                  Raw or cleaned transcript (optional)
  notes_firstname_lastname.md    Personal notes (optional)
```

Templates are in `.ai/agents/general/knowledge_hub_manager_agent/templates/meeting/` -- copy, never edit in place.

## Workspaces

Each person has a personal workspace under `workspaces/`:

```
workspaces/firstname_lastname/
  meeting_notes/     Personal meeting notes
  drafts/            Work in progress (visible to all)
  .temp/             Scratch work (gitignored)
  [anything else]    Free-form: ideas, research, hiring, etc.
```

There is no team-level structure. Workspaces are personal.

## Where Things Go

| What you have | Where it goes |
|---------------|---------------|
| New feature to spec | `projects/{domain}/{feature}/` |
| Product improvement | `projects/{domain}/{feature}/` |
| Bug to investigate | `projects/{domain}/{feature}/` |
| Customer feedback | `knowledge/feedback/{customer_name}/` |
| Personal notes | `workspaces/{you}/` |
| Project meeting notes | Inside the project folder |
| Personal meeting notes | `workspaces/{you}/meeting_notes/` |
| Product reference | `knowledge/` |

## AI-Assisted Workflows

The `.ai/agents/general/knowledge_hub_manager_agent/` folder contains playbooks, skills, and templates that AI tools can use to help with common tasks. See [`.ai/agents/general/knowledge_hub_manager_agent/README.md`](.ai/agents/general/knowledge_hub_manager_agent/README.md) for details.

The entry point is **`.ai/agents/general/knowledge_hub_manager_agent/AGENT.md`**. Load it in whatever AI tool you use. The `AGENTS.md` at the repo root is a wrapper that points there -- it works with tools that auto-load root-level agent files (Claude Code, Codex, Copilot, etc.), but `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md` is the canonical source.

During day-to-day use, treat the framework as read-only -- use the templates by copying them, and follow the playbooks as instructions. When you need to customize the framework itself (add playbooks, update skills, fill in placeholders), load the agent and ask it to help -- it will guide you through the changes.

### What the agent can help with

The agent is a thinking partner, not an autonomous executor. You discuss, decide together, and validate before anything is written. Examples:

- *"Spec EPIC-002"* -- walks through the full pipeline from requirements to tickets
- *"Customer [Name] says they need X"* -- processes feedback, proposes routing
- *"Catch me up on Q1"* -- scans projects and tickets, synthesizes status
- *"Prepare for tomorrow's meeting"* -- proposes an agenda from recent context
- *"I have a meeting transcript to process"* -- proposes what to keep, you decide
- *"Write a test plan for FS.1"* -- reads the spec, drafts structured test cases
- *"I'm new, help me get started"* -- walks you through the hub interactively
- *"This section looks messy, help me clean up"* -- audits and proposes improvements
- *"Where should I put X?"* -- explains the conventions
- *"Help me adapt this framework for our company"* -- walks through placeholders and conventions
- *"I want a playbook for sprint retrospectives"* -- creates new playbooks for your team's needs
- *"Our naming conventions are different"* -- adapts skills and conventions to match your workflow

## Adapting for Your Company

This framework ships with `[Placeholder]` markers in its files. These indicate where you insert your company-specific context. **The fastest way to adapt: load the agent and say *"Help me adapt this framework for our company."***

### Placeholders to fill in

| Placeholder | What to replace with | Where it appears |
|-------------|---------------------|-----------------|
| `[Company Name]` | Your company name | product-context, product-glossary |
| `[Product Name]` | Your main product name | product-context, product-glossary, hub-conventions, AGENT.md |
| `[Web Frontend]` | Name of your web app | product-glossary, hub-conventions, CONTRIBUTING |
| `[Mobile App]` | Name of your mobile app | product-glossary, hub-conventions, CONTRIBUTING |
| `[Support Hub]` | Name of your support/admin tool | product-glossary, hub-conventions, CONTRIBUTING |
| `[Shared Library]` | Name of your shared library | product-glossary, hub-conventions, CONTRIBUTING |
| `[Engineering Team]` | Your engineering team name | training materials |
| `[tech stack]` | Your technology stack (e.g., "React/TypeScript") | product-glossary |
| `[TICKET-ID]` | Your ticket ID format (e.g., "JIRA-12345") | AGENT.md, hub-conventions, examples |
| `[EPIC-ID]` | Your epic/backlog ID format (e.g., "EPIC-001") | AGENT.md, hub-conventions, examples |

### Beyond placeholders

The framework is fully customizable beyond just filling in placeholders:

- **Playbooks** can be added, modified, or removed to match your workflows
- **Skills** can be created for your specific domain knowledge
- **Templates** can be adapted to your document standards
- **Conventions** (naming, folder structure, component prefixes) can be changed
- **The spec pipeline** itself can be shortened, extended, or restructured

All of this is done through conversation with the agent. Load it and describe what you need.

## Git Workflow

1. Work on `dev` for straightforward additions (notes, new meetings, workspace updates)
2. Use feature branches off `dev` for anything that changes shared structure or conventions
3. `main` is a protected branch -- periodic merges from `dev` as stable backups
4. Write clear commit messages: `add: billing/invoice-export requirements` or `fix: visits/scheduling-bug analysis`
5. Keep commits atomic -- one logical change per commit
