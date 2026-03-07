# Validation Plan

Co-author a test/validation plan for a set of tickets. Read the specs and produce structured test cases.

## Inputs

Ask the user for:
- **Which tickets to cover** -- specific FS.N tickets, a whole project, or a specific functional spec
- **Scope** -- full validation plan or focused test cases for critical paths?
- **Test environment** -- any specific setup needed? (data, config, integrations)

## Steps

### 1. Read the specs

Read the relevant functional specification and ticket breakdown:

> "I've read the functional spec at [path] and the ticket breakdown. Let me identify the key behaviors to verify."

### 2. Identify test scenarios

For each ticket (or group of related tickets), extract testable behaviors:

> "Here are the scenarios I'd test:
>
> **FS.1 -- [ticket name]:**
> 1. [scenario]: [expected result]
> 2. [scenario]: [expected result]
> 3. [edge case]: [expected result]
>
> **FS.2 -- [ticket name]:**
> 1. [scenario]: [expected result]
>
> Does this cover the important paths? Any scenarios I'm missing?"

**Checkpoint:** Iterate on the scenario list.

### 3. Structure the plan

Organize into a formal validation plan:

> "Here's the plan structure:
>
> 1. **Prerequisites** -- setup, data, environment
> 2. **Test cases** -- organized by ticket/feature
> 3. **Regression checks** -- existing behavior that must not break
> 4. **Edge cases** -- boundary conditions
>
> Want to adjust the structure?"

Use the template from `.ai/agents/general/knowledge_hub_manager_agent/templates/ticket/validation-plan_v1.md`.

**Checkpoint:** Agree on structure before writing the full plan.

### 4. Write the plan

Draft each section and present for review:

> "Here's the test case for [scenario]:
>
> **Precondition:** [setup]
> **Steps:** [actions]
> **Expected:** [result]
>
> Does this capture the intent?"

Work through each test case with the user.

### 5. Save

Ask: *"I'll save this to `vp/[name]-test-plan.md`. Does the filename work?"*

**Checkpoint:** Confirm before writing.

### 6. Wrap up

> "Validation plan saved at [path]. It covers [N] test cases across [N] tickets. Ready for QA."
