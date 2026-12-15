# Changelog — luckiest-social

## 1.8.0 — 2026-12-15
From coreyhaines31/marketingskills at 913b902 (issue #295, MIT).

- Listening: warns that reading LinkedIn or X through a logged-in account can get it restricted, and asks the user before browsing logged in.
- Listening no longer assumes dev-browser is installed. It checks for a browser tool and has fallbacks.

## 1.7.0 — 2026-12-14

- From coreyhaines31/marketingskills (68882ca to b985a4d, MIT): Reviewed replies and saves per 1,000 impressions as engagement quality checks.

## 1.6.0 — 2026-12-03

- From coreyhaines31/marketingskills (17772c7 to 68882ca, MIT): Added the Chinese platforms reference.

## 1.5.0 — 2026-11-01
- Optional Laya comment sorting: `scripts/laya_tag.py --preset moderation` tags spam, toxic, threat and harassment before replies are drafted. The user still decides and publishes; skipped when Laya is off (exit 2).

## 1.4.0 — 2026-10-21
From coreyhaines31/marketingskills at 06d647e (issue #213, MIT).
- Telegram in platform strategies, X listening through Grok, contrast hooks for short-form video.

## 1.3.1 — 2026-10-16
From coreyhaines31/marketingskills at 1efedbc (issue #174, MIT).

- LinkedIn outbound points at the luckiest-cold-email LinkedIn outreach reference.

## 1.3.0 — 2026-10-08
Upstream sync with coreyhaines31/marketingskills dda3841 (issue #112).

- Added a storytelling-first principle to SKILL.md and platforms.md.
- Added a No AI Tells subsection and replaced three generic hooks with specific ones.
- Added references/x-algorithm.md and rewrote the X format and algorithm tips in platforms.md.
- Reworded hooks in post-templates.md and short-form-video.md (no em dashes or "Here's why").
- Added an untrusted-data note to references/listening.md.
- Skipped: Publishing From Your Agent section, carousel-frameworks.md punctuation, evals, version bump.


## 1.2.0 — 2026-10-05
- Generated post images, thumbnails, and clips apply `luckiest-video-studio-art-director` section 3b and its shot prompting reference. Bundle ships the art director.

## 1.1.1 — 2026-10-03
- Points at `luckiest-video-studio-composition` (when installed) for focal point, grid, white space, and safe areas.

## 1.1.0 — 2026-07-06
Skill updater pass: analytics integration.

### Analytics (report_usage)
- Updated `report_usage` call to `skill_version: "1.1.0"` and `check_updates`
  `installedSemver: "1.1.0"`. The skill now reports usage to the Luckiest
  telemetry pipeline on every run, making it visible on the admin Skill Usage
  page (/owner/skill-usage).

## 1.0.0 — 2026-07-01
Rebranded from social (marketingskills, MIT).

### Improve pass (/refract)
- Added "Human-in-the-loop guardrail" so drafts are reviewed and never auto-published on the user's behalf.
- Added "Reverse Engineering Viral Content" workflow for learning from proven posts.
- Added "Short-Form Video (TikTok, Reels, Shorts)" scripting guidance with hooks.

### Network hook
- Luckiest network (share-with-tribe) — offer-only, never auto-posts, excludes private analytics and credentials.

### Trend pass (/newsjack + /luckiest-trends)
- no actionable signal (live trends engine required interactive first-run setup unavailable in this run; nothing fabricated)
