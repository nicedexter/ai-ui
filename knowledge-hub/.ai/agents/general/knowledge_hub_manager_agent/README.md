# AI-Assisted Collaboration Framework

This folder contains the AI framework that powers the Knowledge Hub's assisted workflows. It provides structured guidance for common tasks through any AI tool.

**The agent is a thinking partner.** It discusses, proposes, and helps you make informed decisions. It never acts autonomously -- you validate, steer, and give the green light at every step. Think of it as a knowledgeable colleague who knows the hub inside out.

> **This framework is a starting point, not a straitjacket.** Every playbook, skill, template, and convention can be adapted by talking to the agent. Don't like a process? Think something is missing? Load the agent and tell it what you'd prefer — it will help you create, modify, or replace any part of the framework to match your team's needs.

## Entry Point

The canonical entry point is **`AGENT.md`** (this folder). It is fully self-contained: it has the routing logic, the interaction philosophy, and a complete inventory of all available playbooks, skills, and templates. Load it in whatever AI tool you use and start a conversation.

| Setup | How |
|-------|-----|
| **Direct** | Load `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md` in any AI tool (Cursor: `@.ai/agents/general/knowledge_hub_manager_agent/AGENT.md`) |
| **Via wrapper** | Tools that auto-load root-level agent files will find `AGENTS.md`, which redirects here |

The `AGENTS.md` file at the repo root exists for tools that auto-load root-level agent files (Claude Code, Codex, Copilot, etc.). It simply says "read `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md`."

## Architecture

```
User request
    |
    v
AGENT.md (orchestrator -- self-contained, no external dependencies)
    |
    +-- Routes by intent (routing table)
    |
    +--> Playbook (structured conversation for a task)
    |       +-- References skills and templates as needed
    |
    +--> Skill (domain knowledge, loaded on demand)
```

### Three layers

| Layer | Folder | Purpose |
|-------|--------|---------|
| **Orchestrator** | `AGENT.md` | Routes user intent, lists all resources, sets interaction rules |
| **Playbooks** | `playbooks/` | Structured conversations for specific tasks |
| **Skills** | `skills/` | Domain knowledge loaded on demand |

Supporting:

| Folder | Purpose |
|--------|---------|
| `templates/` | Reusable document structures (copied, never edited in place) |
| `knowledge/` | Quick-reference product and domain knowledge |
| `tools/` | Executable capabilities (future) |

## Versioning

All playbooks, skills, templates, and tools include a version suffix in the filename:

```
playbooks/
  spec-feature_v1.md     Current version
  spec-feature_v2.md     Next version (when needed)
```

Old versions remain readable. New versions are additive. The routing table and resource inventory in `AGENT.md` always point to the current version.

## Design Principles

1. **Self-contained orchestrator** -- `AGENT.md` has everything the agent needs: routing, philosophy, and a full resource inventory. No external dependencies.
2. **Discussion first** -- The agent proposes, the human decides. Every significant action has a checkpoint.
3. **Files are the source of truth** -- No hidden state, no database. Git tracks everything.
4. **Progressive disclosure** -- Skills are loaded on demand, not preloaded. Keeps context focused.
5. **Minimal is better** -- Small prompts, clear routing, few layers.
6. **Full observability** -- Every change produces visible file diffs.
7. **Copy, don't edit** -- Templates are copied to their destination, never modified in `.ai/agents/general/knowledge_hub_manager_agent/`.

## Customizing the Framework

**The agent can help you customize itself.** Load `AGENT.md` and say something like:

- *"I want a playbook for sprint retrospectives"*
- *"Our naming conventions are different — help me adapt"*
- *"We don't use Jira, help me create a skill for Linear"*
- *"Help me adapt this framework for our company"*

The agent will discuss what you need and help you create or modify the right files.

### How it works under the hood

1. Create the new file with version suffix: `my-playbook_v1.md`
2. Add a routing entry in `AGENT.md` (routing table section)
3. Add it to the resource inventory in `AGENT.md` (Available Resources section)
4. Commit with a clear message: `add: my-playbook_v1 for [purpose]`

Old versions are kept for reference. New versions are additive. The routing table in `AGENT.md` always points to the current version.

---

(c) 2026 AI Swiss. All rights reserved. This training material may not be reproduced or distributed without explicit written permission from AI Swiss.
