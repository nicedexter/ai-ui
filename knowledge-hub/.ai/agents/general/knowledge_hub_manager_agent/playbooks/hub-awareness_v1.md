# Hub Awareness

Scan the knowledge hub and synthesize the current state for an informed conversation. Use this when someone asks to be caught up or wants an overview.

## Steps

### 1. Read the hub structure

Scan the top-level directories to understand what's in the hub:
- `projects/` -- what domains and features exist? What's active?
- `knowledge/` -- what reference material is available? Any recent feedback?
- `workspaces/` -- who has a workspace?

### 2. Explore projects

Scan `projects/` by domain:
- List all domain folders and their features
- For each, check for README, requirements, tickets
- Note which appear active vs. just set up
- Look for project type (feature, bug fix, improvement) in READMEs

### 3. Check customer feedback

Scan `knowledge/feedback/` for the most recent items. Note which customers have been providing input recently.

### 4. Synthesize and present

> "Here's what I see in the hub:
>
> **Active projects:**
> - [N] projects across [domains]: [brief list]
>
> **Recent work:**
> - Features: [list]
> - Bug fixes: [list]
> - Improvements: [list]
>
> **Customer feedback:**
> - Recent input from: [customer list]
>
> **Workspaces:**
> - Active members: [list]
>
> **Knowledge base:**
> - Product overview available in `knowledge/product_overview/`
>
> What would you like to explore further?"

**Checkpoint:** Let the user steer the conversation. They might want to:
- Dive into a specific project
- Review customer feedback
- Check on a specific ticket
- Get a status report

Follow wherever they lead, loading additional skills or playbooks as needed.
