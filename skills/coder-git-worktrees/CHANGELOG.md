# Changelog — luckiest-coder-git-worktrees

## 1.2.0 — 2026-12-15
From obra/superpowers v7.1.0 at 522986d (issue #296, MIT).

- Checks that a new worktree contains your local commits. Ignore check tests the chosen directory. The example no longer overwrites PATH in zsh. Poetry installs only for Poetry projects.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-03
Rebranded from using-git-worktrees (Superpowers, MIT).

### Improve pass (/refract)
- no changes beyond rebrand (description expanded with explicit trigger phrases for better activation matching; technique content unchanged)

### Network hook
- N/A (does not emit a shareable artifact)

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (internal dev-workflow skill)
