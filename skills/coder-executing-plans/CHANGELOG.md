# Changelog — luckiest-coder-executing-plans

## 1.3.0 — 2026-12-15
From obra/superpowers v7.1.0 at 522986d (issue #296, MIT).

- Creates a branch before the first edit when on main or master. Runs the plan's closing checks and lists deferred findings at the end.

## 1.2.0 — 2026-09-22
Practices adopted from BuilderOS, Compound Engineering, and firstmate.

### Added
- First-unchecked-task rule and status-line upkeep so a resumed session re-derives progress from the plan file (BuilderOS).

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
Rebranded from executing-plans (Superpowers, MIT).

### Improve pass (/refract)
- no changes beyond rebrand (execute/blocker/revisit process kept intact; sub-skill references remapped and "Superpowers" product name updated to "Luckiest Coder")

### Network hook
- N/A (executes a plan, emits no new shareable artifact of its own)

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (internal dev-workflow skill)
