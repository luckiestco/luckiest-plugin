# Changelog — luckiest-video-studio-recreate

## 1.4.0 — 2026-12-15
- Step 2 labels how each shot was made (filmed, AI, avatar, 3D, code, screen
  recording, still, and more) with evidence, using `references/how-made.md`.
- Only shots that need AI are generated. Code, screen, and still shots are listed
  under "Not generated" with a cheaper way to make them.
- Shots that share people and a set are grouped into one generation, even when
  they are apart in the edit. Takes a swap list.
- New `scripts/compare.mjs` plays the source and the remake side by side.
- Triggers on "clone this video" and "how was this video made".
- Ideas ported from JuneYaooo/rea-video (Apache-2.0). No code copied.

## 1.3.0 — 2026-10-08
- Step 1 runs `luckiest-video-watcher` in study mode for the transcript and sound
  notes that feed each shot's audio and on-screen text.

## 1.2.0 — 2026-10-08
- Step 4a locks repeated people and sets before any video: a character sheet, an
  empty set plate, one approved first look, then start frames per shot on a
  contact sheet. Shots animate from their start frames with the sheet as reference.
- Step 4c drafts every clip cheaply and finalizes only approved, on-screen takes.
- Practice studied from the PD House motion guide (pdhouse.notion.site/motion-guide). Ideas only, no prompts copied.

## 1.1.0 — 2026-10-05
- Carries the art director's look into every shot prompt when installed.

## 1.0.1 — 2026-10-03
- Points at `luckiest-video-studio-composition` (when installed) for focal point, grid, white space, and safe areas.

## 1.0.0 — 2026-10-01
- New sub-skill: URL or mp4 to a per-shot prompt list (`prompts.md`,
  `prompts.json`), AI generation through the creative MCP with a cost check
  first, concatenation, and a shot-by-shot comparison against the source.
- `--prompts-only` stops after the prompts for use in any video tool.
