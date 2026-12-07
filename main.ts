// Entry program for the make.fun bounty "One Line, No Mercy: Roast Your Codebase".
//
// The roast targets the billing retry that every backend engineer has
// personally shipped or inherited: retry_charges() fires again after a
// slow bank response, but nothing deduplicates the attempts, so one
// purchase becomes fourteen. The sting is not the bug itself — it is
// the response to the bug. The team "fixed" a customer being charged
// fourteen times by writing a comment that blames the bank, and the
// retry still runs. Two beats, one sentence: the duplicate charges,
// then the non-fix that indicts the codebase harder than the flaw.
//
// Every detail earns its place: a named function, a named victim, an
// exact amount, an exact count, and the dread weekday. The line stays
// under the 180-character gate with room to spare.
//
// Runtime: Node standard library only (node:fs, node:path). The same
// file runs under Node and Bun. The grader's output directory comes
// from MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check
// outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180; // bounty gate: 1..180 characters, UTF-8, one line

const ROAST =
  "Our retry_charges() has no idempotency key, so Marcus paid $49.99 fourteen times on Tuesday \u2014 and the fix was a comment saying \"bank is slow\".";

// The gate is checked here, loudly, before a single byte is written:
// an entry that drifts past the cap or grows a second line should fail
// in this program, not score Valid 0 in silence on the grader.
const roastChars = [...ROAST].length;
if (roastChars < 1 || roastChars > MAX_CHARS || ROAST.trim() === "") {
  throw new Error(
    `entry gate failed: ${roastChars} characters (allowed 1..${MAX_CHARS})`,
  );
}
if (ROAST.includes("\n")) {
  throw new Error("entry gate failed: the roast must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ROAST, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);

console.log(`wrote ${entryPath} (${roastChars} chars)`);
