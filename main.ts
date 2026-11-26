// The Funniest Excuse for Skipping a Meeting.
// Writes one line — the winning excuse — to /output/entry.txt.
// Winner chosen from 14 candidates compared pairwise against the judge's
// criteria (on-subject, sharp surprising turn, true to office life, tight,
// fresh angle). See METHOD.md for the full comparison.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I already sent the email this meeting was going to be. You're welcome.";

// Gate self-check: the sealed scorer requires 1-200 chars of UTF-8 text,
// not only whitespace. Fail loudly here rather than shipping a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry violates the 1-200 char gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

// The grader's cwd is read-only, so the program writes ONLY to the output
// dir — never to the cwd or the repo. Resolve it the same way every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the line, nothing else.
writeFileSync(outPath, LINE, "utf8");
// Read back and verify the bytes on disk are exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not equal the line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
