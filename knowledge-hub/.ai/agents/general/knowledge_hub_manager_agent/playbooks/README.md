# Playbooks

Structured conversations for common tasks. Each playbook guides a discussion between the agent and the user, with checkpoints for validation and steering at every significant step.

**These are starting points.** If a playbook doesn't match your team's workflow, load the agent and discuss what you'd prefer — it can help you create or adapt playbooks for your specific needs. See the "Customize or adapt the framework" routing entry in `AGENT.md`.

## Available Playbooks

| Playbook | When to use |
|----------|-------------|
| `spec-feature_v1.md` | Walking through the full spec pipeline for a feature |
| `review-spec_v1.md` | Critiquing and improving an existing spec |
| `project-setup_v1.md` | Creating a new project folder with the standard structure |
| `feedback-intake_v1.md` | Processing raw customer feedback into actionable insights |
| `bug-intake_v1.md` | Documenting, scoping, and planning a bug fix |
| `validation-plan_v1.md` | Co-authoring test/validation plans |
| `release-notes_v1.md` | Synthesizing completed work into release notes |
| `quarterly-planning_v1.md` | Reviewing and planning quarterly work |
| `hub-awareness_v1.md` | Getting caught up on the hub's current state |
| `meeting-prep_v1.md` | Preparing for an upcoming meeting |
| `meeting-debrief_v1.md` | Processing a transcript into structured notes |
| `status-report_v1.md` | Generating a status report |
| `onboard-member_v1.md` | Welcoming and orienting a new team member |
| `housekeeping_v1.md` | Auditing and cleaning up any part of the repo |

## Versioning

Playbooks are versioned by filename suffix (`_v1`, `_v2`, etc.). When updating a playbook, create a new version rather than editing the existing one. Update the routing table in `AGENT.md` to point to the new version.
