# Changelog — luckiest-coder-finishing-a-branch

## 1.3.0 — 2026-12-15
From obra/superpowers v7.1.0 at 522986d (issue #296, MIT).

- Never deletes files that were never committed. Lists them, asks what to do, and keeps the worktree when there is no answer. Also checks git-ignored brainstorm sessions and unfinished plan ledgers. Fixed: cleanup read the worktree path after changing directory. Deferred findings go in the PR description.

## 1.2.0 — 2026-09-22
Practices adopted from BuilderOS, Compound Engineering, and firstmate.

### Added
- Step 0 learning capture with the durable-bar counterfactual, one learning per note (Compound Engineering ce-compound).

### Analytics
- `check_updates` installedSemver and `report_usage` skill_version -> 1.2.0.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-03
Rebranded from finishing-a-development-branch (Superpowers, MIT).

### Improve pass (/refract)
- no changes beyond rebrand (description expanded with explicit trigger phrases; "Superpowers created this worktree" provenance note rebranded to "Luckiest Coder"; technique content unchanged)

### Network hook
- N/A (does not emit a shareable artifact)

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (internal dev-workflow skill)
