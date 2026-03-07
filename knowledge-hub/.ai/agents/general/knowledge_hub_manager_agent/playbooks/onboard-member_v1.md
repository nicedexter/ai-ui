# Onboard Member

Welcome and orient a new team member through an interactive walkthrough of the knowledge hub.

## Inputs

Ask the user for:
- **Name** (first and last)
- **Role** (developer, product, QA, etc.)
- **Focus area** (what they'll primarily work on)

## Steps

### 1. Create the workspace

Propose the workspace:

> "I'll create your workspace at `workspaces/firstname_lastname/` with a README, meeting_notes/ folder, and drafts/ folder. The README will describe who you are and what you work on. Does that sound right?"

**Checkpoint:** Confirm the location and structure before creating anything.

### 2. Draft the workspace README

Draft a lightweight README:

> "Here's a draft for your workspace:
>
> # [Name]
> **Role:** [role]
> **Focus:** [what they work on]
>
> ## Current Work
> - [to be filled in]
>
> ## Notes
> - `meeting_notes/` -- Personal meeting notes
> - `drafts/` -- Work in progress
>
> Does this look right?"

**Checkpoint:** Get approval before writing.

### 3. Create the workspace

Only after approval, create:
- `workspaces/firstname_lastname/README.md`
- `workspaces/firstname_lastname/meeting_notes/.gitkeep`
- `workspaces/firstname_lastname/drafts/.gitkeep`

### 4. Walk through the hub

Give an interactive orientation:

1. **What this hub is** -- "This is where we capture requirements, specs, designs, tickets, meeting notes, and customer feedback. Everything is version-controlled in Git."

2. **The spec pipeline** -- "Our core workflow goes: Requirements -> Functional Spec -> Design -> Ticket Breakdown -> Validation Plan. You'll find this pattern in `projects/`."

3. **Key areas**:
   - `projects/` -- "All work lives here: features, bug fixes, improvements. Organized by domain and feature. Here's what's active right now: [scan and list]"
   - `knowledge/` -- "Product reference, including the [Product Name] overview. Also contains raw customer feedback in `knowledge/feedback/`."
   - `workspaces/` -- "Personal spaces. Yours is now at [path]"

4. **The AI agent** -- "You can load `.ai/agents/general/knowledge_hub_manager_agent/AGENT.md` in Cursor (or any AI tool) to get help with anything: speccing features, processing feedback, preparing meetings, finding information."

5. **Everything is customizable** -- "The entire framework — every playbook, skill, template, and convention — is customizable. If something doesn't fit how your team works, load the agent and discuss what you'd prefer. It will help you create new playbooks, adapt existing processes, or reshape conventions to match your needs. The agent is the central point for all work and for evolving the framework itself."

After each point, pause: *"Questions? Anything you'd like to know more about?"*

### 5. Quick wins

Suggest immediate next steps based on their role:

- **Developer**: "Check out the current projects. Pick one and read through its requirements and tickets."
- **Product**: "Look at `knowledge/feedback/` and the current projects. The spec-feature playbook is your best friend."
- **QA**: "Check the validation plans in recent projects. The validation-plan playbook can help you write new ones."

### 6. Wrap up

> "You're all set. Your workspace is at `workspaces/[name]/`. Load the agent anytime for help. Welcome aboard."

Confirm:
- [ ] Workspace created
- [ ] Contributor has repo access
- [ ] Contributor understands the hub structure
- [ ] Contributor knows how to use the AI agent
