# Skill: Approval and Release

Section 8 is the human sign-off that a spec chapter is complete. Release is the frozen baseline.

---

## Approval mechanisms by safety class

| Safety class | Approval mechanism |
|-------------|-------------------|
| **Class A** | Engineer self-review + PR approval by one peer |
| **Class B** | PR approval by peer + tech lead or designated reviewer |
| **Class C** | Formal design review meeting with named participants, recorded decision, PR approval by review panel |

---

## How PR approvals serve as design reviews

PR approvals on protected branches can serve as design review records — *if your SOP defines them as such*.

Requirements:
- **Protected branches** prevent merging without required approvals.
- **CODEOWNERS** enforce that the right people review the right chapters.
- **Branch protection rules** require status checks (CI green) before merge.
- The SOP defines who must approve each safety class.

---

## Section 8 content

```markdown
## 8. Approval

| Role | Name | Date | Decision |
|------|------|------|----------|
| Engineer | @developer | 2026-02-25 | Approved |
| Tech Lead | @tech-lead | 2026-02-25 | Approved |

### Design review
- **PR:** #456
- **Review date:** 2026-02-25
- **Participants:** @developer, @tech-lead, @qa-lead
- **Decision:** Approved — all sections complete, all tests pass,
  risk controls verified, validation confirmed.
- **Open items:** None
```

---

## Release process

### Frozen artifacts

During development, the spec chapter is a living document. At release:

1. **Create a signed, protected git tag:** `git tag -s v1.0.0`
2. The tag is the frozen Design History File.
3. The auditor asks "what was approved for release 1.0?" — you show the tag.
4. The signature proves who created it and that contents are unaltered.
5. The living spec continues evolving on the development branch.

### Class B and above requirements

- Release tags must be **cryptographically signed**.
- Created only from **protected branches**.
- Authorized releasers controlled via **SSO + MFA**.
- Branch protection requires: designated reviewers, passing status checks, no force-push.

This makes the release baseline tamper-evident by policy.

### Release packaging procedure

Define in your SOP:
- What the tag must contain
- Who can create it
- How it maps to the deployed artifact
- Release notes location and format

---

## Post-release changes

Every post-release change goes through the same process:
1. Update the chapter.
2. Review and approve per safety class.
3. New git tag.

The chapter continues to live and evolve. Each release is a frozen snapshot.

---

## Checklist before release

For a detailed, fill-in-ready checklist, see `templates/release_checklist.md`.

- [ ] All chapters at `approved` status
- [ ] Hazard inventory reviewed and current
- [ ] All verification evidence links valid and pointing to archived artifacts
- [ ] All validation completed on representative system
- [ ] Release notes updated
- [ ] Git tag created and signed (Class B/C)
- [ ] Release packaging procedure followed
