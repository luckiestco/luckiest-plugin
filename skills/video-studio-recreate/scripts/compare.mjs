#!/usr/bin/env node
// Play a source video and its remake side by side on one timeline, to check pacing.
// Usage: node compare.mjs <source> <remake> <out.mp4> | node compare.mjs --self-check
// Source is on the left with its audio. The shorter video holds its last frame.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import assert from "node:assert/strict";

const run = (cmd, argv) => {
  const r = spawnSync(cmd, argv, { encoding: "utf8", maxBuffer: 64 << 20 });
  if (r.error) throw new Error(`${cmd} not found`);
  if (r.status !== 0) throw new Error(`${cmd} exited ${r.status}: ${r.stderr.slice(-400)}`);
  return r.stdout;
};

const probe = (file) => {
  const p = JSON.parse(run("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration", "-of", "json", file]));
  const v = p.streams.find((s) => s.codec_type === "video");
  if (!v) throw new Error(`no video stream: ${file}`);
  return { width: v.width, height: v.height, duration: Number(p.format.duration), audio: p.streams.some((s) => s.codec_type === "audio") };
};

const compare = (source, remake, out) => {
  for (const f of [source, remake]) if (!existsSync(f)) throw new Error(`no such file: ${f}`);
  if ([source, remake].some((f) => resolve(f) === resolve(out))) throw new Error("output would overwrite an input");
  const a = probe(source);
  const b = probe(remake);
  const total = Math.max(a.duration, b.duration);
  const side = (i, d) => `[${i}:v:0]fps=30,scale=-2:720,setsar=1,tpad=stop_mode=clone:stop_duration=${(total - d + 1).toFixed(3)}[v${i}]`;
  run("ffmpeg", ["-y", "-v", "error", "-i", source, "-i", remake,
    "-filter_complex", `${side(0, a.duration)};${side(1, b.duration)};[v0][v1]hstack=inputs=2[v]`,
    "-map", "[v]", "-map", "0:a:0?", "-t", total.toFixed(3),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-c:a", "aac", "-movflags", "+faststart", out]);
  return { source: a.duration, remake: b.duration, difference: +(b.duration - a.duration).toFixed(3) };
};

const selfCheck = () => {
  const dir = mkdtempSync(join(tmpdir(), "compare-"));
  try {
    const [a, b, out] = ["a.mp4", "b.mp4", "out.mp4"].map((f) => join(dir, f));
    run("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "testsrc=s=360x640:r=24:d=2", "-f", "lavfi", "-i", "sine=d=2", "-pix_fmt", "yuv420p", a]);
    run("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "testsrc2=s=1280x720:r=30:d=3", "-pix_fmt", "yuv420p", b]);
    const r = compare(a, b, out);
    const o = probe(out);
    assert.ok(Math.abs(r.difference - 1) < 0.1, `difference ${r.difference}`);
    assert.ok(Math.abs(o.duration - 3) < 0.1, `duration ${o.duration}`);
    assert.equal(o.height, 720);
    assert.ok(Math.abs(o.width - (405 + 1280)) <= 2 && o.width % 2 === 0, `width ${o.width}`);
    assert.ok(o.audio, "source audio kept");
    compare(b, a, out); // silent, longer source
    assert.equal(probe(out).audio, false);
    assert.throws(() => compare(a, b, a), /overwrite/);
    console.log("self-check passed");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

const args = process.argv.slice(2);
try {
  if (args[0] === "--self-check") selfCheck();
  else if (args.length !== 3) throw new Error("usage: compare.mjs <source> <remake> <out.mp4> | --self-check");
  else {
    const r = compare(...args);
    console.log(`source ${r.source.toFixed(2)}s, remake ${r.remake.toFixed(2)}s, difference ${r.difference}s. Wrote ${args[2]}`);
  }
} catch (e) {
  console.error(`error: ${e.message}`);
  process.exit(1);
}
