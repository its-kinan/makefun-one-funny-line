// One Funny Line — make.fun entry (program/v1).
// Writes a single funny line to entry.txt. No network, no randomness,
// no timestamps: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my smartwatch how I slept. It said: you didn't \u2014 you just lay there rehearsing arguments you already won.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed gate: 1 to 200 UTF-8 characters, not only whitespace.
// Fail loudly here rather than shipping an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate at ${LINE.length} characters`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
