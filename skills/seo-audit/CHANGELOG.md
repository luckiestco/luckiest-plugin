# Changelog — luckiest-seo-audit

## 1.5.0 — 2026-12-15
From coreyhaines31/marketingskills at 913b902 (issue #295, MIT).

- Sitemap check now samples submitted URLs per page template and records status codes, redirect targets, and failures.
- Lighthouse in Chrome DevTools as the fallback when PageSpeed Insights is unavailable, with results labeled as lab data.
- References are now a routing table that also lists title tags, local SEO, and rankings push. The international checklist moved into `references/international-seo.md` to keep SKILL.md under 500 lines.
- Held: upstream's `npx lighthouse` command, because it installs a package. Eval no longer expects FAQ rich results.

## 1.4.0 — 2026-12-14

- From coreyhaines31/marketingskills (68882ca to b985a4d, MIT): Back-button hijacking check, Google favorites button, substantive-edit rule for update dates.

## 1.3.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Applied upstream wording and reference updates that fit this fork.

## 1.2.1 — 2026-10-21
From coreyhaines31/marketingskills at 06d647e (issue #213, MIT).
- `x-default` is a recommended fallback, not required for valid hreflang; report broken annotations without assuming the whole set fails.

## 1.2.0 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- New references: title tags, rankings push (striking-distance keywords), local SEO (profile, citations, pages and measurement).

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from seo-audit (marketingskills, MIT).

### Improve pass (/refract)
- Added "JavaScript Rendering & Crawlable Content" subsection: audit raw HTML vs rendered DOM so client-side-only content and internal links (invisible to Googlebot) are caught, verified via the GSC URL Inspection rendered view. The source only flagged this blind spot for schema, not for primary content/links.
- Added "Crawl Evidence" checklist under Crawlability: use GSC Crawl stats and server log files as ground truth for what Googlebot actually fetches, instead of auditing crawlability purely by structural assumption.

### Network hook
- Added one "Share with your tribe" offer at the end (offer only, never auto-posts, no credentials or private Search Console data shared without explicit ask).

### Trend pass (/newsjack + /luckiest-trends)
- No actionable signal. The luckiest-trends engine was in first-run state (requires interactive setup wizard: browser-cookie consent, tool installs) and could not run in this non-interactive session; newsjack-detector likewise needs a client profile/live monitor. Timeboxed. Nothing verifiable with a date + source was found, so no trend-derived changes were made (no fabrication).
