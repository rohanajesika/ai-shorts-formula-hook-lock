// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Entry program: writes the 278-char formula to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula, applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
// Hook: alarm 06:00 + blurred balance unblurring, first line plants the open loop.
// Captions: word-by-word, Anton, bottom; $/times in yellow because they are the proof.
// Beats: 02:00/03:30/05:00 one line each, fail re-hook at 21s, payoff loops to the alarm.
// Tools: GPT-4o + ElevenLabs Adam + CapCut, 1080x1920, cuts every 1.5s.
// Series: same alarm frame, new balance every day.
const ENTRY =
  "0-2s: alarm 06:00, $412->438 unblurs; 'AI farmed while I slept-broke 1 rule.' " +
  "CAPS: word-by-word Anton bottom; $/times yellow=proof. " +
  "BEATS: 2:00/3:30/5:00 1 line; 21s fail re-hook; 27-30s loop 2 alarm, tomorrow's Q. " +
  "GPT-4o+11Labs Adam+CapCut 1080x1920 cut 1.5s. " +
  "Same alarm, new $.";

// The gate: entry.txt must be UTF-8 text of 1 to 280 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  console.error(`gate fail: entry is ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
