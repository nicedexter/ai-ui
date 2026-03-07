# Review Spec

Critique and improve an existing requirements document, functional specification, or design doc. Unlike spec-feature (which walks through creation), this playbook focuses on reviewing what already exists.

## Inputs

Ask the user for:
- **Which document to review** -- path to the requirements, functional spec, or design doc
- **Review focus** -- completeness? Clarity? Technical accuracy? Edge cases? All of the above?
- **Context** -- any specific concerns or areas they want extra attention on?

## Steps

### 1. Read the document and its context

Read the target document. Also read related files in the same project folder:
- If reviewing a functional spec, also read the requirements
- If reviewing a design doc, also read the functional spec
- If reviewing requirements, check if customer feedback exists for the feature

### 2. Assess completeness

Check the document against what a good spec of its type should contain:

**For requirements:**
- Clear user/business need stated?
- Functional and non-functional requirements listed?
- Scope defined (in-scope and out-of-scope)?
- Assumptions documented?
- Open questions flagged?

**For functional specs:**
- Every requirement addressed?
- System behavior described clearly (current vs. new)?
- Data model changes documented?
- API changes described?
- UI changes for both web and mobile considered?
- Error handling specified?
- Migration/backward compatibility addressed?

**For design docs:**
- Technical approach justified?
- Data model complete and consistent with spec?
- API contracts detailed enough for implementation?
- Edge cases considered?
- Performance implications noted?

### 3. Identify issues

Organize findings:

> "Here's what I found:
>
> **Gaps** -- things that are missing:
> - [missing item]
>
> **Ambiguities** -- things that could be interpreted multiple ways:
> - [unclear section]
>
> **Inconsistencies** -- things that contradict each other or other docs:
> - [conflict]
>
> **Edge cases** -- scenarios not addressed:
> - [edge case]
>
> **Suggestions** -- improvements for clarity or structure:
> - [suggestion]
>
> Let's go through these. Which ones concern you most?"

**Checkpoint:** Discuss each finding. The user may explain that something is intentional, out of scope, or needs to be fixed.

### 4. Propose improvements

For each issue the user wants to address, draft the improvement:

> "For [issue], I'd suggest adding this to the spec:
>
> [proposed text]
>
> Does this capture what you mean?"

**Checkpoint:** Get approval for each change.

### 5. Apply changes

Only after approval, update the document.

### 6. Wrap up

> "Review complete. Here's what we addressed:
> - [N] gaps filled
> - [N] ambiguities clarified
> - [N] edge cases added
>
> The spec at [path] is updated. Anything else to review?"
