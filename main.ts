// Defend Your Weirdest Food Combo in One Line — make.fun entry
// (u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
//
// The grader runs `node /bot/main.ts` (node 22, no network, read-only /bot)
// with a writable /output (MAKEFUN_OUTPUT_DIR); two runs must be
// byte-identical. The sealed gate reads ONLY /output/entry.txt (UTF-8,
// 1 to 199 chars, not only whitespace) — so this program writes exactly
// the winning line there, and also prints it to stdout as the action log.
// No input, no clock, no randomness, no network: fully deterministic
// by construction.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles dipped in peanut butter: the brine cuts the fat, the crunch meets the cream — it's a deconstructed PB&J with a backbone.";

// Self-check, run before anything is written or printed: the entry must
// be exactly one line of 1 to 199 chars (Unicode code points), not only
// whitespace (verified locally: 128 chars). If this ever fails, exit
// non-zero with the complaint on stderr and write/print nothing, so a
// broken line can never reach the gate.
const charCount = [...LINE].length;
if (LINE.includes("\n") || charCount < 1 || charCount > 199 || !LINE.trim()) {
  console.error("entry line violates the one-line / 1-199-char rule");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
