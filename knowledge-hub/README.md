# knowledge-hub

An AI-assisted knowledge management and collaboration framework for software teams. Provides structured workflows for feature specification, project management, meeting processing, and more — through any AI tool.

## How to Get Started

**Read [`QUICKSTART.md`](QUICKSTART.md)** — it covers everything from first setup to team-wide adoption in six practical steps.

The short version: load the agent in your AI tool and talk to it.

```
@.ai/agents/general/knowledge_hub_manager_agent/AGENT.md Help me get started
```

The agent will guide you — whether you're adapting the framework for your company, speccing a feature, processing feedback, preparing a meeting, onboarding a new member, or just exploring what's here.

> **Everything in this framework is customizable through conversation with the agent.** Don't like a playbook? Think a process is missing? Want to change a convention? Load the agent and tell it what you'd prefer. It will help you create, adapt, or replace any part of the framework to match your team's needs. The agent is the central point for all work — and for evolving the framework itself.

## Adapting for Your Company

This framework ships with `[Placeholder]` markers throughout its files — like `[Company Name]`, `[Product Name]`, `[Web Frontend]`, etc. These indicate where you should insert your own company-specific context.

**The fastest way to adapt:** load the agent and say *"Help me adapt this framework for our company."* It will walk you through every placeholder and help you fill them in.

Or do it manually — see `CONTRIBUTING.md` in the agent folder for a full list of placeholders and what each one means.

## What's Inside

### Two agents, one framework

| Agent | Purpose | Location |
|-------|---------|----------|
| **Knowledge Hub Manager** | Team collaboration: specs, feedback, meetings, projects, onboarding | `.ai/agents/general/knowledge_hub_manager_agent/` |
| **AI-First Development Agent** | Software development: spec chapters, verification, validation, regulatory compliance | `.ai/agents/general/ai-driven_dev_agent/` |

Both agents follow the same philosophy: **discuss before doing, checkpoint at every step, the human decides.** They're thinking partners, not autonomous executors.

### The knowledge hub itself

```
knowledge-hub/
├── projects/               All work: features, bugs, improvements (by domain/feature)
├── knowledge/              Shared reference, glossary, feedback
├── workspaces/             Personal spaces (notes, drafts, meeting notes)
└── .ai/                    AI agent frameworks
```

---

(c) 2026 AI Swiss. All rights reserved. This training material may not be reproduced or distributed without explicit written permission from AI Swiss.
