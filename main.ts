// JSONL object filter: keep only the lines that parse as one JSON
// object, byte for byte, in input order.
//
// A line ends at LF and nowhere else, so the input is split on the
// LF byte and a CR stays part of its line. Each line's text goes to
// JSON.parse, which takes exactly the RFC 8259 grammar; the line
// passes when the value is an object and not an array or null.
// Passing lines are written from the original bytes, never from a
// re-serialization, so spacing, escapes, key order and duplicate
// keys survive untouched. The answer file is always written, even
// when no line passes.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const data = readFileSync(join(inputDir, name));

const kept = [];
let start = 0;
for (let i = 0; i <= data.length; i++) {
  if (i < data.length && data[i] !== 0x0a) continue;
  if (i === data.length && start === data.length) break;
  const line = data.subarray(start, i);
  start = i + 1;
  // Quick gate: the first non-whitespace byte must open an object.
  // JSON white space is space, tab and CR here (LF ends the line).
  let j = 0;
  while (j < line.length && (line[j] === 0x20 || line[j] === 0x09 || line[j] === 0x0d)) j++;
  if (line[j] !== 0x7b) continue;
  try {
    const value = JSON.parse(line.toString("utf8"));
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      kept.push(line, Buffer.from("\n"));
    }
  } catch {
    // Malformed JSON is dropped, never fatal.
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), Buffer.concat(kept));
