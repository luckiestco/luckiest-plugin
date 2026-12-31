# How each shot was made

Label every shot before writing prompts. The label decides who remakes it and
whether it costs credits. Judge the base picture only. Captions, titles, and
stickers on top are overlays: list them, but do not let them change the label.

## Labels and routes

| Label | What to look for | How to remake it | Generated? |
|---|---|---|---|
| `live` | Grain that changes every frame, handheld shake, readable background text, cloth and liquid that behave | AI video, or the user films it (give framing, camera height, key light side, hard or soft light) | Yes, unless the user will film |
| `ai` | Skin and light too clean, garbled signs, edges that boil, slow floating motion, hands that change | AI video | Yes |
| `avatar` | Locked front-facing framing, only the mouth and head move | Avatar or lip-sync model with a synthetic presenter and voice, or the user on camera | Yes |
| `3d` | Geometry and materials stay exact while the camera moves, clean shadows, no flicker | AI video from a still, or a 3D render when the object must be exact | Yes |
| `2d` | Drawn characters that act, stable lines, pose often held for two frames | Character sheet, then AI video from first and last frames | Yes |
| `stop-motion` | Real clay, felt, or paper, steppy motion, slight light flicker | Best filmed for real at about 12 stills a second. AI only approximates it | Yes, unless the user will film |
| `code` | Crisp type, flat or gradient color, straight edges, eased entrances, background frozen while parts move, particle or line fields | `luckiest-video-studio` scene in HyperFrames | No |
| `screen` | Real app or web page, dense small text, buttons, cursor, scrolling | The user records their own product, or `luckiest-video-studio` rebuilds the UI | No |
| `still-move` | One photo or picture fills the frame and only scales or slides, nothing inside it moves | One image plus ffmpeg `zoompan` | No (one image at most) |
| `held` | A picture or card that does not change | One image or a HyperFrames card | No (one image at most) |
| `film` | Known actors, studio lighting, a channel mark, wide picture inside black bars | Never reuse it. Make a new shot with the same framing and light | Yes, as a new scene |
| `unsure` | Evidence conflicts or is missing | Write the lean, for example "unsure, leans ai", and what would settle it. Ask the user when the route changes the cost | Ask |

A screenshot, card, or video placed inside a designed layout (a background, a
title, a frame around it) is `code`, even when the only motion is a slow zoom. List
the inner piece as material the user must supply. `screen` is for a live recording
of someone using an app.

## Measure first

Run these on the source. They need only ffprobe and ffmpeg.

**File tags.** An AI label or a camera model here is strong evidence. It covers
the whole file, so still judge each shot. Missing tags prove nothing, because
platforms strip them.

```bash
ffprobe -v error -show_entries format_tags:stream_tags:stream=codec_type,avg_frame_rate -of json "<file>"
```

**Changing frames per shot.** Counts the frames that differ from the one before.
The last `frame=` number, printed to stderr, divided by duration times fps is the
share kept. Run it once per shot, and on a few 4 second windows across the file.

```bash
ffmpeg -hide_banner -ss <start> -t <duration> -i "<file>" -map 0:v:0 -vf mpdecimate -fps_mode vfr -f null -
```

| Frames kept | Points to |
|---|---|
| 30 fps file, the same 80% in every window (96 of 120) | A 24 fps source converted to 30: `ai`, `3d`, or `film`. Phones do not do this. With a "phone" look, start from `ai` |
| 30 fps file, nearly all | Leans `live`, when the picture is a real scene |
| 24 fps file, nearly all | Nothing. `ai`, `film`, and `live` all look like this, so decide by looking |
| Native 50 or 60 fps, nearly all | Leans `live` |
| Uneven and well under 80%, flat graphics | `code` or `screen`: parts move, the rest is frozen |
| About half in a character shot | Drawings held for two frames: `2d` |
| One or two frames | `held` |

## Then look

The splitter's frames are small. Pull a full-size frame for hands, faces, and
text, and a strip to see what changes during the shot:

```bash
ffmpeg -v error -ss <time> -i "<file>" -frames:v 1 "<out>.jpg"
ffmpeg -v error -ss <start> -t <duration> -i "<file>" -vf "fps=4,scale=480:-2,tile=4x2" -frames:v 1 "<out>.jpg"
```

Realistic hands, motion blur, and handheld shake do not prove `live`. Current AI
video has all three. Before you write `live`, check these and name the result:

- **Text on objects.** Read the logo or label in every shot it appears in. Spelling
  that changes between shots, or is gibberish, means `ai`.
- **Cause and effect.** Things must change for a visible reason. Whole fruit that
  becomes a smoothie with nothing spinning means `ai`.
- **Object identity.** The same glass, lid, or ring keeps its shape across shots.

| Easy to mix up | What settles it |
|---|---|
| `live` or `ai` | The three checks above, plus the frame share. One odd frame can be compression |
| `3d` or `ai` in a 3D style | In real 3D the object keeps its exact shape. In AI it drifts slightly within the shot |
| `code` or `screen` | Code has large type and staged entrances. A recording has small text, controls, and a cursor |
| `code` or `3d` | Code glows and gradients have no surface texture. 3D has material, shadow, and contact |
| `still-move` or a slow AI push in | Look for breathing, blinking, or hair. If anything inside moves, it is not a still |
| `live` or `film` | Who shot it. Footage the creator cut in from a movie or show is `film` |
| `avatar` or `live` talking head | In an avatar the shoulders and background stay fixed while only the face works |

## Rules

1. Measured evidence beats "it looks like". When they disagree, run the three
   checks again. If they still disagree, write `unsure` with a lean, never the label
   that only the look supports.
2. Recompressed downloads lose grain. On those, smooth skin alone is not proof of
   AI. Ask for the original file when the label changes the cost.
3. Every label carries its evidence in a few words. No evidence means `unsure`.
4. Labels describe how a picture was probably made. Never present one as proof
   that a real person's video is fake.
