# Quickstart: Adopting This Framework

This guide is for someone who just got this repository and wants to make it work for their team. It's honest about what it takes — and about why it's worth it.

The short version: **everything happens through conversation with the agent.** Setting up, filling in your company details, converting existing work, running a pilot, spreading adoption — you do it all by loading the agent in your AI tool and talking to it.

---

## Step 1: Make it yours (30 minutes)

This framework ships with `[Placeholder]` markers like `[Company Name]`, `[Product Name]`, `[Web Frontend]`, etc. Before anything else, you need to fill them in.

**Don't do this by hand.** Load the agent and let it walk you through every placeholder:

```
@.ai/agents/general/knowledge_hub_manager_agent/AGENT.md
Help me adapt this framework for our company.
```

The agent will:
1. Scan all files for placeholders
2. Ask you what to fill in for each one (your company name, product names, component names, tech stack, ticket ID format)
3. Make the replacements with you
4. Confirm everything looks right before saving

This is also a good time to look at the conventions (naming, folder structure, component prefixes) and tell the agent if something doesn't fit. It will help you adjust. Nothing is sacred — change whatever doesn't work for your team.

---

## Step 2: Bring in what you already have (1-2 hours)

If you have an existing codebase, you don't start from zero. You bring your existing reality into the framework.

**Gather your sources.** Pull together whatever you have — repositories, design docs, architecture diagrams, Confluence pages, Notion docs, Jira epics, README files, API specs. Drop them into a workspace folder:

```
workspaces/your_name/existing_material/
```

Then load the agent:

```
@.ai/agents/general/ai-driven_dev_agent/AGENT.md
I have an existing codebase and documentation in workspaces/your_name/existing_material/.
Help me consolidate this into spec chapters.
```

The agent will help you:
- Extract requirements from your existing code and docs
- Draft an architecture overview from what's already built
- Identify the major components and their boundaries
- Organize everything into proper spec chapters

You're not rewriting your codebase. You're giving it a proper foundation that was probably missing — the kind of documentation that makes onboarding new people possible and that makes AI actually useful on your project.

> **Be realistic here.** You don't need to document everything on day one. Start with the parts of your system that you're actively working on. The rest can wait.

---

## Step 3: Run a small pilot (1-2 weeks)

Don't try to convert your entire team overnight. Pick one real piece of work — a feature, a ticket, a bug fix — and run it through the framework.

**Pick something small but real:**
- A feature that's already in your backlog
- A bug that needs proper investigation
- An improvement that's been floating around

Load the agent and start:

```
@.ai/agents/general/ai-driven_dev_agent/AGENT.md
I want to start a new spec chapter for [describe your ticket or feature].
Help me initialize the structure and draft the requirements.
```

Walk through the full flow: requirements, risk controls, design, verification planning. See how it feels. Notice what the agent does well and where you'd do things differently.

**This is the critical moment.** If a playbook feels wrong, if a step seems unnecessary, if the naming convention doesn't match how your team thinks — tell the agent. It will help you adapt the process right there.

```
@.ai/agents/general/knowledge_hub_manager_agent/AGENT.md
The spec-feature playbook has too many steps for our small features.
Help me create a lightweight version.
```

The framework should fit your team, not the other way around.

---

## Step 4: Show your team (week 2-3)

Once you've run the pilot and adjusted the framework to your liking, bring your team in.

**Run a workshop.** Keep it short (60-90 minutes). Show, don't tell:

1. **Open with the problem.** Why are specs scattered? Why does onboarding take so long? Why do AI tools feel like black boxes? Your team already knows these pain points — name them.

2. **Demo the pilot.** Walk through the real feature you just spec'd. Show the files, the structure, how the agent helped. Don't present slides — show the actual repository.

3. **Show different flows.** Demo 2-3 scenarios that your team does daily:
   - *"I have a bug to fix"* — show the quick-fix flow
   - *"I need to spec a new feature"* — show the full pipeline
   - *"I have a meeting transcript"* — show how the agent turns it into structured notes and action items
   - *"I'm lost, what's going on this quarter?"* — show how the agent catches you up on current work across the hub

4. **Let people try.** Give them 15 minutes to load the agent and ask it something real. Nothing convinces like firsthand experience.

5. **Be honest about the effort.** This isn't magic. It takes a few weeks to feel natural. But once it clicks, you don't go back.

---

## Step 5: Start with super-users (weeks 3-6)

You won't convert everyone at once, and you shouldn't try. Find 2-3 people who are curious and willing to try it on their next piece of work.

**What makes a good super-user:**
- They're already frustrated with scattered docs or opaque AI tools
- They're working on something concrete in the next sprint
- They're willing to give honest feedback

**Support them actively.** Check in after their first spec. Pair with them on their first ticket breakdown. Answer questions quickly. The early experience shapes everything.

**Run show-and-tell sessions.** Every two weeks, have your super-users demo what they've done:

- *"Here's the feature I spec'd and how the agent helped me break it down into tickets"*
- *"Here's how I used the framework for a bug investigation — it took me 20 minutes instead of half a day"*
- *"Here's what I changed about the process because the default didn't fit our workflow"*

These sessions do more than any training. When people see a colleague — not a consultant, not a manager, but someone who does the same work they do — show how this changed their day-to-day, curiosity spreads naturally.

---

## Step 6: Let it spread (weeks 6+)

After a few show-and-tell sessions, you'll notice people starting to ask questions. *"Can I use this for my thing?"* That's the signal.

**What helps at this stage:**
- Make the onboarding playbook smooth. Load the agent and say *"I'm new, help me get started"* — it should feel effortless.
- Keep the show-and-tell sessions going. They're the heartbeat of adoption.
- Celebrate when someone creates a new playbook or adapts a convention. That means they own it now.
- Don't mandate. Invite. People adopt tools that make their life easier, not tools they're told to use.

**What to watch for:**
- If people avoid the framework, ask why. Something is probably too heavy or doesn't fit. Adjust it.
- If the specs are always out of date, the process has too much friction. Simplify.
- If only one person uses it, the pilot wasn't visible enough. Run another demo.

---

## The one rule

**Always work with the agent.**

Not because it's a requirement — because it's the fastest path. The agent knows the structure, the conventions, the templates, the workflows. It remembers what you forget. It catches what you miss.

And if you don't like how the agent works — if a playbook is too rigid, if a convention is wrong, if a whole workflow is missing — load the agent and change it. Every single part of this framework exists as a file that you can read, discuss, and rewrite. The agent will help you do it.

This is not a tool you install and forget. It's a way of working that evolves with your team. The sustained effort is real — but so is the payoff. Teams that adopt this tend to find that AI goes from "nice toy" to "I can't imagine working without it" within a few weeks.

Start small. Stay honest. Keep iterating.

---

## Quick reference

| What you want to do | What to say to the agent |
|---------------------|--------------------------|
| Fill in company details | *"Help me adapt this framework for our company"* |
| Convert existing code to specs | *"Help me consolidate my existing codebase into specs"* |
| Start a pilot feature | *"Initialize a new spec chapter for [feature]"* |
| Fix a bug using the framework | *"I need to fix a bug in [component]"* |
| Adapt a process you don't like | *"The spec-feature playbook doesn't fit us — help me change it"* |
| Create a missing workflow | *"I want a playbook for [your workflow]"* |
| Onboard a new team member | *"I'm new, help me get started"* |
| Get caught up | *"Catch me up on what's happening"* |

**Agent entry points:**
- Knowledge hub (team collaboration): `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md`
- Development (spec chapters, implementation, compliance): `.ai/agents/general/ai-driven_dev_agent/AGENT.md`

**Deeper reading:**
- Development agent overview: `.ai/agents/general/ai-driven_dev_agent/README.md`
- Hub conventions: `.ai/agents/general/knowledge_hub_manager_agent/CONTRIBUTING.md`
- Decision guide ("when do I do what?"): `.ai/agents/general/ai-driven_dev_agent/docs/faq.md`
- Quick reference (one-page cheat sheet for daily use, once you're set up): `.ai/agents/general/ai-driven_dev_agent/docs/quick-reference.md`
- Full vision document: `.ai/training/ai-driven_development/README.md`

---

(c) 2026 AI Swiss. All rights reserved. This training material may not be reproduced or distributed without explicit written permission from AI Swiss.
