# Changelog — luckiest-ads

## 1.7.0 — 2026-12-15
From coreyhaines31/marketingskills at 913b902 (issue #295, MIT).

- New references/meta-default-settings.md: dated checks (December 11, 2026) for Meta features that ship switched on (product browsing, promo codes from your website, Product showcase on API-built ads, Threads placements), with opt-outs.
- The weekly operating check now audits new platform defaults, which do not show in change history.

## 1.6.0 — 2026-12-14

- From coreyhaines31/marketingskills (68882ca to b985a4d, MIT): New references/chatgpt-ads.md (ChatGPT Ads platform playbook) and a ChatGPT Ads row in Platform Selection.

## 1.5.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Weekly readout is one minute; fixed a link to a reference we do not carry.

## 1.4.0 - 2026-11-04
- New sub-skill: luckiest-usertest walks the funnel with blind personas before ad spend (Before Starting, step 4).

## 1.3.0 — 2026-10-21
From coreyhaines31/marketingskills at 06d647e (issue #213, MIT).
- Weekly Operating Check: fixed check order, one call per check (HOLD, FIX, TEST, INVESTIGATE), facts, hypotheses, and missing data, and a stakeholder readout. New references/operating-check.md.
- Reads the Paid Ads and Learnings sections of the product marketing context. New eval for the operating check.
- Skipped: hunks for references this fork lacks (audit guardrails, playbooks); full resync stays in #201.

## 1.2.1 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- Description points outbound to target accounts at luckiest-cold-email.

## 1.2.0 — 2026-10-08
Upstream sync with coreyhaines31/marketingskills dda3841 (issue #112).

- Added references/reading-google-ads-data.md (withheld search terms, conversions vs all_conversions, small-sample table, break-even CVR, verified/inferred/stale) with a pointer in SKILL.md.
- Added a search-terms-are-a-sample rule to the kill-vs-keep rules, and new description triggers.
- Added Brand vs. non-brand section; optimize on non-brand ROAS, judge scaling headroom on blended ROAS.
- Merged the two learning-phase mistakes into one bullet and merged the ab-testing/cro related-skills lines.
- Skipped: audit-guardrails and creative-research edits (files not in this fork); registry link rewrites; evals.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from ads (marketingskills, MIT).

### Improve pass (/refract)
- Added an RSA platform-limit drift caveat: character/asset limits change over time, so verify against Google's current docs if compliant output is rejected rather than assuming the output is wrong.
- Added "Kill vs. Keep Decision Rules" with concrete spend/data thresholds (judge only after ~1-3x target CPA or ~50 conversions, respect the learning phase, explicit kill and scale signals) — the original only said "if CPA too high" with no decision rule.
- Added a conversion signal-loss note: browser pixels under-report post-iOS ATT / ITP / ad blockers, so prefer server-side signals (Meta CAPI, Google enhanced/offline conversions) and read client-only counts as a floor.

### Network hook
- "Share with your tribe" OFFER (never auto-post, never sends account IDs, spend, pixel data, or audiences unless the user explicitly includes them) so others working the same platform/objective can pick up where the user left off.

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (timeboxed; the durable, verifiable signal-loss/limit-drift facts were captured in the improve pass instead of fabricating a dated trend).
