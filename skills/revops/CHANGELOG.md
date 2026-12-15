# Changelog — luckiest-revops

## 1.5.0 — 2026-12-15

- From coreyhaines31/marketingskills at 913b902 (issue #295, MIT). New pipeline-math reference. Corrected the flat 3-4x coverage target: needed coverage is 1 ÷ win rate.

## 1.4.0 — 2026-12-14

- From coreyhaines31/marketingskills (68882ca to b985a4d, MIT): Exclude internal and test accounts with exact domain matches before pipeline metrics.

## 1.3.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Applied upstream wording and reference updates that fit this fork.

## 1.2.1 — 2026-10-21
From coreyhaines31/marketingskills at 06d647e (issue #213, MIT).
- Lead scoring built from decision-time features, split before tuning, and checked on an untouched holdout.

## 1.2.0 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- New inbound-routing reference (enrich-then-route after a form with a bounded wait and fallback). Outbound pipeline stages. Attio replaces Clearbit in the tools table.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from revops (marketingskills, MIT).

### Improve pass (/refract)
- Added "Start by finding the leak" diagnose-before-design guidance in Before Starting, so a single broken handoff doesn't trigger a full RevOps rebuild.
- Added a PLG scoring caveat under MQL Definition: product-usage signals (activation, seat expansion, feature adoption) outweigh marketing engagement in product-led motions.
- Added a benchmark-freshness caveat under the metrics dashboard: benchmarks are directional and must be validated against the user's own closed-won data, not cargo-culted.

### Network hook
- Added a share-with-tribe / pick-up-where-they-left OFFER in Output Format: after delivering recommendations, the agent may offer to surface the sanitized RevOps setup to the user's Luckiest tribe. Never auto-posts, never shares credentials, stops on decline.

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (luckiest-trends engine requires interactive first-run setup — cookie/credential extraction and network signup — which is out of scope for this rebrand and was not run; timeboxed, nothing fabricated).
