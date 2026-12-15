# Changelog — luckiest-cro

## 1.2.0 — 2026-12-15
From coreyhaines31/marketingskills at 913b902 (issue #295, MIT).

- New reference `screen-simplification.md`: the three answers test, plus before and after counts of words, buttons, exits, and steps for a cluttered screen.
- New phone-first check: the promise, one proof point, and the primary action or phone number should be visible before scrolling.
- Held: upstream's `screen-counts.mjs` script. Counts are done by hand.

## 1.1.1 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- Reference routing table (form, experiments); enrichment after a lead form points at luckiest-revops; enrichment tool list updated.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from cro (marketingskills, MIT).

### Improve pass (/refract)
- Added confidence labeling (High/Medium/Low) on each recommendation so users do not over-trust advice given on a page seen without analytics.
- Added optional ICE (Impact, Confidence, Ease) prioritization scoring to make the Quick Wins vs. High-Impact split defensible.

### Network hook
- "Pick up where the tribe left off" — after an audit, optionally offer (never auto-post, no credentials) to share the CRO audit with the user's Luckiest tribe so others working on the same page type can continue it.

### Trend pass (/newsjack + /luckiest-trends)
- Added an "AI-Referred Traffic Fit" analysis dimension: traffic from AI answer engines (ChatGPT, Perplexity, Claude, Gemini) arrives pre-briefed and converts far higher than organic (roughly 18% vs. ~1.76% for Google organic), but tolerates less top-of-funnel education and increasingly lands on the homepage. Source: Search Engine Land, "What 13 months of data reveals about LLM traffic, growth, and conversions" (https://searchengineland.com/what-13-months-of-data-reveals-about-llm-traffic-growth-and-conversions-470115); Contentsquare, "What Is AI-Referred Traffic? 2026 Benchmarks" (https://contentsquare.com/blog/ai-referred-traffic/) — retrieved 2026-07-01.
