# Release Checklist: v{X.Y.Z}
Date: {YYYY-MM-DD} | Release manager: {name}

<!--
  TEMPLATE: Release packaging checklist
  Complete all items before creating the release tag.
-->

## Pre-release checks

### Chapters
- [ ] All chapters included in this release are at `approved` status
- [ ] No chapters have unresolved `[NEEDS CLARIFICATION]` flags
- [ ] All chapter version numbers are current

### Verification evidence
- [ ] All verification artifacts are archived to controlled store
- [ ] All artifact links in chapters point to archived (not expiring) locations
- [ ] CI passing on the release branch

### Validation
- [ ] All included features validated on representative system
- [ ] Section 5 complete for all included chapters
- [ ] Usability confirmed where applicable

### Risk management
- [ ] Hazard inventory reviewed and confirmed current
- [ ] All new hazards from included chapters reflected in inventory
- [ ] Production incidents since last release reviewed for risk impact

### Regulatory
- [ ] Approvals match safety class requirements for all chapters
- [ ] CODEOWNERS enforced correct reviewers
- [ ] AI governance page current (if AI tools were updated)

## Release execution

### Tag creation
```bash
# Class B/C: cryptographically signed
git tag -s v{X.Y.Z} -m "Release v{X.Y.Z}: {summary}"

# Class A only: annotated tag
git tag -a v{X.Y.Z} -m "Release v{X.Y.Z}: {summary}"
```

- [ ] Tag created from protected branch
- [ ] Tag signed by authorized releaser (SSO + MFA verified)
- [ ] Tag pushed to remote

### Release notes
- [ ] Release notes document created/updated
- [ ] All included features listed with chapter references
- [ ] Known issues documented
- [ ] Breaking changes highlighted

### Deployment
- [ ] Deployment procedure followed
- [ ] Post-deployment verification completed
- [ ] Monitoring confirmed — no anomalies

## Post-release

- [ ] All included chapter statuses updated to `released`
- [ ] Jira/Linear tickets confirmed closed (should already be closed at `approved` — verify)
- [ ] Team notified
- [ ] Release notes published/shared

## Sign-off

| Role | Name | Date |
|------|------|------|
| Release manager | | |
| Tech lead | | |
