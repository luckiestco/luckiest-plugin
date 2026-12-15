# Changelog — luckiest-ai-seo

## 1.8.0 — 2026-12-15
From coreyhaines31/marketingskills at 913b902 (issue #295, MIT).

- Corrected FAQ and HowTo schema advice across the skill: Google stopped showing FAQ rich results on May 7, 2026 and retired HowTo in September 2023, and no well-documented study isolates an AI citation lift from `FAQPage` markup. Use visible FAQ sections and supported schema types.
- New reference `fact-consistency.md`: check that your own pages, docs, profiles, and site chat state the same price, trial, and contract facts.
- Crawler check: `robots.txt` 4xx and 5xx meaning, and how to read CDN or WAF blocks.
- Removed a source link flagged by a security scanner and kept its dated findings as text.
- How AI search works moved to `references/how-ai-search-works.md` to keep SKILL.md under 500 lines.
- Held: upstream's `check-ai-crawlers.mjs` script (network calls).

## 1.7.0 — 2026-12-14

- From coreyhaines31/marketingskills (68882ca to b985a4d, MIT): Generative AI reports now show clicks and CTR; EEA aggregator and supplier eligibility; substantive-edit rule for update dates.

## 1.6.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Applied upstream wording and reference updates that fit this fork.

## 1.5.0 — 2026-11-12
From coreyhaines31/marketingskills at 17772c7 (issue #232, MIT).

- Robots.txt: default to one wildcard rule, named groups only for deliberate exceptions.
- Omnia added to the monitoring tools.
- prompt-portfolio: read results by topic and fix existing pages before writing new ones.
- platform-ranking-factors: Bing AI Performance report and Brave crawl requests.

## 1.4.1 — 2026-10-23
- Removed the dead `tools/REGISTRY.md` link. The tool table stays.

## 1.4.0 — 2026-10-21
From coreyhaines31/marketingskills at 06d647e (issue #213, MIT).
- Five new references: AI attribution, answer accuracy, agent defaults, multilingual and commerce, prompt portfolio. Routed from the reference table.
- Meta AI and Muse: `meta-webindexer`, `meta-externalagent`, `meta-externalfetcher`, and `facebookexternalhit` in the crawler guidance.
- Evidence order for weighing claims. Corrected stats: AI Overviews about 48% (BrightEdge, Feb 2026), dated ChatGPT citation shares, no fixed schema lift.
- Fact-family fan-out matrix in content patterns. Proof as text and dated facts in agent readability.
- Skipped: upstream refs not in this fork (agent-readiness, citations-vs-recommendations, format-volatility); links to them trimmed. link-building not forked.

## 1.3.0 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- Reference routing table for the six bundled references.
- Test queries spread across buyer awareness stages; findings turned into page fixes and a PR target list; Wikipedia and review-site presence asked up front.
- Related skills: luckiest-lead-magnets.

## 1.2.0 — 2026-10-08
Upstream sync with coreyhaines31/marketingskills dda3841 (issue #112).

- Crawler guidance rewritten by purpose (search discovery, user retrieval, training, Google-Extended); fixed the mistake and pitfall that said blocking GPTBot kills citation; robots.txt example and checklist row updated.
- Critical stats rewritten with sources and dates plus a drift caveat; added the organic-rankings-still-matter sentence.
- Inauthentic-mentions rule extended (fake awards, owned review sites, FTC 2024 reviews rule); added consensus-profile and LinkedIn bullets and a prompt-tracking tip.
- platform-ranking-factors.md: softened AI Overviews and schema claims, updated Copilot and Claude sections.
- content-types.md: added Industry / Segment Pages.
- Added references/linkedin-ai-citations.md and references/positioning-and-consensus.md (curl check removed, links to files absent in this fork removed).
- Skipped: updates to agent-readiness, citations-vs-recommendations, format-volatility, youtube-ai-citations (not in this fork), evals, and registry link rewrites.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from ai-seo (marketingskills, MIT).

### Improve pass (/refract)
- Added `AGENTS.md` as a first-class machine-readable file (new trigger phrase + a short section alongside `llms.txt` and `/pricing.md`). The original mentioned it only in passing.
- Added an "Audit non-determinism" note: AI answers vary across sessions/regions/days, so priority queries should be checked 2-3 times and logged as a citation rate rather than a single yes/no.

### Network hook
- Share-with-tribe: after the AI Visibility Audit, the skill offers (never auto-posts) to surface the query set, citation findings, and gaps to the user's Luckiest tribe so others auditing the same competitors can pick up where they left off. No credentials or private analytics shared.

### Trend pass (/newsjack + /luckiest-trends)
- No actionable signal. The newsjack CLI is not installed and no verifiable host web-search tool was available in this session, so no external signal could be confirmed. The source content is already dated to mid-2026 (Google OKF June 2026, Princeton GEO KDD 2024). No fabricated signal was added.
