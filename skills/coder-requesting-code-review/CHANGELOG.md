# Changelog — luckiest-coder-requesting-code-review

## 1.3.0 — 2026-12-15
From obra/superpowers v7.1.0 at 522986d (issue #296, MIT).

- No duplicate review after each task when a plan executor already reviews it.

## 1.2.0 — 2026-12-06
Upstream port: ideas from alibaba/open-code-review (Apache-2.0).

### Added
- Reviewer writes a risk plan first, groups changed files and gives every file its own pass, and ends with pre-merge decisions (required fix, acceptance check, owner choice).
- Effort levels: low, medium (default), high set 1 to 3 review rounds.
- Fact-check filter: drop a finding only when the diff proves it wrong.
- Project rules from `.luckiest/review-rules.md`, matched by path.
- Language checklists in `references/review-checklists/` (default, TS/JS, Python, SQL, GitHub workflows).

## 1.1.1 — 2026-10-16

- BASE_SHA example uses `cut` instead of `awk` (from obra/superpowers at bb92a77 (v7.0.0, MIT)).

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-03
Rebranded from requesting-code-review (Superpowers, MIT).

### Rebrand
- Frontmatter `name` -> luckiest-coder-requesting-code-review; added license + metadata.
- Removed `superpowers/` path fragment from the example plan path
  (docs/superpowers/plans/... -> docs/plans/...).
- Added "Staying current" MCP check_updates section.

### Improve pass (/refract)
- Rewrote the `description` for trigger-matching with concrete trigger phrases.
  No workflow content changed.

### Network hook
- assist-request: added ONE optional offer line — when the reviewer surfaces a
  Critical/Important issue the agent cannot resolve alone, it may offer a tribe
  assist via the Luckiest MCP `request_assist` tool. Offer-only, never auto-sent.

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (internal dev-workflow skill)
