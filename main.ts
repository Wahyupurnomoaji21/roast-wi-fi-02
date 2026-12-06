// Roast Your Wi-Fi — v2 entry program.
//
// One job: write a single roast line to the grader's output file.
// The file must hold UTF-8 text of 1-180 characters, one line, not only
// whitespace, and no trailing newline — the roast exactly as written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// v2 roast — a fresh angle: the Wi-Fi that always stalls on the final
// scene of a film, then ransoms the ending back.
const ROAST_LINE =
  "My Wi-Fi buffers at the final scene of every film — it already knows the ending and charges me rent to keep it hostage.";

// Gate limits from the competition rules.
const LOW = 1;
const HIGH = 180;

// Anchor every path to this file's own location. The grader may invoke
// the program from any directory, so nothing here may be relative.
const HERE = dirname(fileURLToPath(import.meta.url));

function problemsWith(line: string): string[] {
  const found: string[] = [];
  if (line.length < LOW || line.length > HIGH) {
    found.push(`length ${line.length} outside ${LOW}-${HIGH}`);
  }
  if (line.trim() === "") {
    found.push("only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    found.push("more than one line");
  }
  return found;
}

function destination(): string {
  const envDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  const base = envDir.length > 0 ? envDir : "/output";
  return resolve(base, "entry.txt");
}

function run(): void {
  const problems = problemsWith(ROAST_LINE);
  if (problems.length > 0) {
    console.error(`roast-wi-fi-02: invalid roast — ${problems.join("; ")}`);
    process.exit(1);
  }

  const target = destination();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ROAST_LINE, "utf8");

  // Read it back: what the grader sees must be the roast, byte for byte.
  const back = readFileSync(target, "utf8");
  if (back !== ROAST_LINE) {
    console.error("roast-wi-fi-02: read-back mismatch");
    process.exit(1);
  }

  console.log(
    `roast-wi-fi-02: wrote ${ROAST_LINE.length} chars to ${target} (script: ${join(HERE, "main.ts")})`,
  );
}

run();
