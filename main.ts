// Roast Your Wi-Fi — revised v2 entry.
//
// The program has one duty: hand the grader a single roast line in
// /output/entry.txt (or wherever MAKEFUN_OUTPUT_DIR points). The sealed
// scorer only accepts UTF-8 text of 1-180 characters, exactly one line,
// not blank, with no trailing newline — so the line is checked here
// before anything is written, and the written file is read back and
// compared byte for byte before the program reports success.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The roast itself. The router stalls on the last scene of every film
// and then ransoms the ending back — a hostage negotiation with a
// spinning wheel.
const ROAST =
  "My Wi-Fi buffers at the final scene of every film — it already knows the ending and charges me rent to keep it hostage.";

// Gate bounds taken from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

// Where this file lives, so the output path never depends on the
// directory the grader happens to launch from.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// Each rule is its own tiny checker; a checker returns a reason when
// the line breaks it, or null when the line passes. Counting code
// points rather than UTF-16 units keeps the length honest for any
// punctuation.
type Checker = (line: string) => string | null;

const gateChecks: Checker[] = [
  (line) => {
    const n = Array.from(line).length;
    return n < MIN_CHARS ? `too short: ${n} chars (min ${MIN_CHARS})` : null;
  },
  (line) => {
    const n = Array.from(line).length;
    return n > MAX_CHARS ? `too long: ${n} chars (max ${MAX_CHARS})` : null;
  },
  (line) => (line.trim().length === 0 ? "blank: only whitespace" : null),
  (line) =>
    line.includes("\n") || line.includes("\r") ? "not a single line" : null,
];

function firstGateFailure(line: string): string | null {
  for (const check of gateChecks) {
    const reason = check(line);
    if (reason !== null) return reason;
  }
  return null;
}

function outFile(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim() ?? "";
  const folder = fromEnv === "" ? "/output" : fromEnv;
  return resolve(folder, "entry.txt");
}

// Read the file back and confirm it is the roast, nothing else.
function confirmWritten(target: string): boolean {
  return readFileSync(target, "utf8") === ROAST;
}

function main(): void {
  const failure = firstGateFailure(ROAST);
  if (failure !== null) {
    console.error(`roast-wi-fi-02: roast rejected — ${failure}`);
    process.exit(1);
  }

  const target = outFile();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ROAST, { encoding: "utf8" });

  if (!confirmWritten(target)) {
    console.error("roast-wi-fi-02: written file does not match the roast");
    process.exit(1);
  }

  console.log(
    `roast-wi-fi-02: wrote ${Array.from(ROAST).length} chars to ${target} (from ${SCRIPT_DIR})`,
  );
}

main();
