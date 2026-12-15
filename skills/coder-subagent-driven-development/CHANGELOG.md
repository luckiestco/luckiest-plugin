# Changelog — luckiest-coder-subagent-driven-development

## 1.5.0 — 2026-12-15
From obra/superpowers v7.1.0 at 522986d (issue #296, MIT).

- Branch guard before Task 1. Implementers get the plan's Goal and Global Constraints. Runs the plan's closing checks and lists deferred findings.

## 1.4.0 — 2026-11-18
Upstream port: ideas from Tencent/LoopForge (MIT).

### Added
- Task reviewer Part 0 scope gate: diff files must be on the task's Files list and every stated check needs a passing result.

## 1.3.0 — 2026-11-12

- Moved "Constructing Reviewer Prompts" and "Example Workflow" into `references/` so SKILL.md stays under 20,000 characters and survives compaction (idea from obra/superpowers v7.0.1, 2ce8aa1, MIT).

## 1.2.1 — 2026-10-16

- `sdd-workspace` writes its `.gitignore` only when none exists, so a repo's committed one is kept (from obra/superpowers at bb92a77 (v7.0.0, MIT)).

## 1.2.0 — 2026-09-22
Practices adopted from BuilderOS, Compound Engineering, and firstmate.

### Added
- Status vocabulary locked as a typed contract: never rename, abbreviate, or extend (Compound Engineering lfg).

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
Rebranded from subagent-driven-development (Superpowers, MIT).
Cross-references remapped via the name map (requesting-code-review,
git-worktrees, writing-plans, executing-plans, tdd, finishing-a-branch).
Script `.superpowers/sdd/` workspace path fragments replaced with
`.luckiest-coder/sdd/` in sdd-workspace, review-package, task-brief, and SKILL.md.

### Improve pass (/refract)
- no changes beyond rebrand — the controller process, review-loop discipline,
  and file-handoff mechanics are the load-bearing content and were kept intact.

### Network hook
- share-with-tribe: the final whole-branch review produces a shareable review
  package; added one optional OFFER line to share it with the tribe.

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (internal dev-workflow skill)
