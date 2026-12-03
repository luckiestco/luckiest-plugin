# Changelog — luckiest-content-strategy

## 1.2.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Applied upstream wording and reference updates that fit this fork.

## 1.1.2 — 2026-10-23
- Removed dead `tools/` integration links from the headless CMS reference. Sanity, Contentful, and Strapi stay as plain names.

## 1.1.1 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- Information-gain gate: write one sentence on what a searchable piece adds that the current top results lack, or don't write it.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from content-strategy (marketingskills, MIT).

### Improve pass (/refract)
- Added an "Existing Content First: Audit Before Producing" section with a keep/refresh/consolidate/retire decision model. The original treated strategy as net-new production only, even though its own eval #2 ("200+ posts, flat traffic") requires an audit-and-refresh workflow. Content decay was previously unaddressed.
- Expanded the single "optimize for AI/LLM discovery" line into concrete answer-engine planning guidance (question-shaped, self-contained, extractable sections) and cross-referenced luckiest-ai-seo instead of duplicating depth.

### Network hook
- Share-with-tribe: after the content strategy is delivered, the skill offers (never auto-posts) to surface the pillar map and priority topics to the user's Luckiest tribe so others planning in the same space can pick up where they left off. Private research, transcripts, and credentials are never shared.

### Trend pass (/newsjack + /luckiest-trends)
- No actionable signal. The newsjack CLI is not installed and no verifiable host web-search tool was available in this session, so no external signal could be confirmed. No fabricated signal was added.
