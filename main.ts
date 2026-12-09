// ETH Tomorrow: Sharpest Price Call Wins entry.
//
// Writes one sharp ETH price call to entry.txt in the output directory.
// The call commits to one direction (up), names one checkable catalyst
// (tonight's US core CPI print at or below 0.2% m/m), gives a concrete
// target close (above $1,560) and one exact invalidation level (a close
// below $1,467). It is anchored to the live price at build time
// (ETH ~ $1,503 on 2026-12-09 21:51 UTC, up ~4.8% on the day after the
// post-FOMC dip was bought), so the target clears the day's $1,546 high
// while the invalidation sits under the bounce's support shelf.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The call. Gate contract: UTF-8 text of 1-240 characters, one to two
// sentences, stating a direction, a key catalyst and an exact
// invalidation level.
const line =
  "From $1,503, ETH rises tomorrow to close above $1,560 as tonight's US core CPI prints at or below 0.2% m/m and the hawkish-hike discount unwinds. Wrong if ETH closes below $1,467.";

function main(): void {
  const text = line.trim();
  if (text.length === 0 || text.length > 240) {
    throw new Error(`call must be 1-240 characters, got ${text.length}`);
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length > 2) {
    throw new Error(`call must be one to two sentences, got ${sentences.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), text + "\n", "utf8");
}

main();
