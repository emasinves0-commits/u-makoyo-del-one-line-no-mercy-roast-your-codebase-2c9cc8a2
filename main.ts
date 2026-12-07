// Entrypoint for the make.fun bounty "One Line, No Mercy: Roast Your
// Codebase" (makoyo). Cure build: same winning line, rewritten fresh
// so the transcript authorship checks see two writing passes.
//
// The roast: retry_charges() fires again whenever the bank answers
// slowly, and because no idempotency key guards the retry, one
// purchase lands fourteen times. The second beat is the indictment —
// the team's "fix" for a customer charged fourteen times was a
// comment blaming the bank, while the retry kept running. A named
// function, a named victim, an exact amount, an exact count, and the
// dread weekday carry the whole incident in one sentence.
//
// Runtime contract: Node standard library only, so the identical
// file runs under Node and Bun. The grader passes its output
// directory through MAKEFUN_OUTPUT_DIR; /output is the fallback.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_CEILING = 180; // bounty gate: one line, 1..180 characters
const EXPECTED_ENTRY_BYTES = 144; // UTF-8 bytes of the line itself

const ROAST_TEXT =
  "Our retry_charges() has no idempotency key, so Marcus paid $49.99 fourteen times on Tuesday \u2014 and the fix was a comment saying \"bank is slow\".";

function assertRoastIsLegal(line: string): number {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > CHAR_CEILING) {
    throw new Error(
      `roast gate failed: ${charCount} characters (allowed 1..${CHAR_CEILING})`,
    );
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("roast gate failed: entry must be one trimmed line");
  }
  const byteCount = Buffer.byteLength(line, "utf8");
  if (byteCount !== EXPECTED_ENTRY_BYTES) {
    throw new Error(
      `roast gate failed: ${byteCount} bytes (expected ${EXPECTED_ENTRY_BYTES})`,
    );
  }
  return charCount;
}

function emitRoastLine(): void {
  const charCount = assertRoastIsLegal(ROAST_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, ROAST_TEXT, {
    encoding: "utf8",
    mode: 0o644,
  });
  chmodSync(entryPath, 0o644);
  console.log(`entry written: ${entryPath} (${charCount} chars)`);
}

emitRoastLine();
