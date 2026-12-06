// Entry program for the make.fun bounty "One Line, No Mercy: Roast Your Codebase".
//
// The roast: a billing function with no idempotency key charges one
// customer every four seconds, and support reframes the victim as the
// company's most loyal user. The turn is the reframing — the billing
// catastrophe becomes a loyalty metric — and every number in the line
// checks out (four seconds since Tuesday is roughly 60,000 charges),
// so the absurdity is arithmetic, not decoration.
//
// Runtime: Node standard library only (node:fs, node:path). The same
// file runs under Node and Bun. The grader's output directory comes
// from MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check
// outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180; // bounty gate: 1..180 characters, UTF-8, one line

const ENTRY =
  "Customer #8429 has paid $49.99 every four seconds since Tuesday because upsert_user_profile has no idempotency key — 60,000 charges in, support calls him our most loyal user.";

// The gate is checked here, loudly, before a single byte is written:
// an entry that drifts past the cap or grows a second line should fail
// in this program, not score Valid 0 in silence on the grader.
const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS || ENTRY.trim() === "") {
  throw new Error(`entry gate failed: ${chars} characters (allowed 1..${MAX_CHARS})`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry gate failed: entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
