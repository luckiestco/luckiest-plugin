# Attribution

`luckiest-video-studio-recreate` is a Luckiest sub-skill of
`luckiest-video-studio`. The per-shot video-to-prompt approach was informed by
`imooooc/video-to-prompt` (MIT); no code was copied. Shot detection reuses
`luckiest-video-studio-reference/scripts/shots.mjs` (ffmpeg scene score). URL
downloads use `yt-dlp` (Unlicense), installed by the user. Generation and
analysis run through the user's connected creative MCP.

The identity lock and draft-then-finalize steps (1.2.0) were informed by the PD House motion guide (pdhouse.notion.site/motion-guide); no prompts were copied.

The how-made labels, per-shot routing, same-set grouping, swap list, and side-by-side check (1.4.0) were adapted from JuneYaooo/rea-video (Apache-2.0, https://github.com/JuneYaooo/rea-video, pinned c0270c4). Written in our own words; no code was copied.
