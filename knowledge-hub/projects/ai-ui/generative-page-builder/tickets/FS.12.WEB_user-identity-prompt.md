# FS.12.WEB: User Identity Prompt

**Parent:** Generative Page Builder
**Component:** WEB
**Estimate:** S

## Summary

On first load (or when no identity is stored), show a prompt dialog asking the user for their name and role. This identity is passed as system context to the agent.

## Functional Spec Reference

- Functional spec: Section 6 (System context)
- REQ-23

## Acceptance Criteria

- [ ] On app load with no stored identity: modal dialog prompts for name and role
- [ ] User can enter free-text name and role
- [ ] Identity stored in localStorage (persists across sessions)
- [ ] Identity passed in the `context` object on every `/api/agent` request
- [ ] User can change identity later (settings or re-prompt mechanism)
- [ ] If identity exists in localStorage, skip the prompt and load directly

## Technical Notes

- Simple modal with two text inputs (name, role)
- Store in localStorage under a key like `gpb-user-identity`
- Pass as `context.userIdentity: { name, role }` in agent requests
- The agent's system prompt uses this to personalize widget suggestions

## Dependencies

- FS.5 (chat sidebar — identity needs to be passed with chat messages)

## Out of Scope

- Authentication / authorization
- Role-based permissions or access control
