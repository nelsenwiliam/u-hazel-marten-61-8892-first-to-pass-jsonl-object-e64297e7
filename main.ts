import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name = readdirSync(inputDir).find((n) => n.endsWith(".in"));
if (!name) throw new Error("no .in file in input dir");
const id = name.slice(0, -3);
const data = readFileSync(join(inputDir, name));

const LF = Buffer.from([0x0a]);
const kept: Buffer[] = [];
let start = 0;
while (start < data.length) {
  let end = data.indexOf(0x0a, start);
  if (end === -1) end = data.length;
  // Only a line whose first non-whitespace byte is "{" can be an object;
  // JSON whitespace is space, tab and CR here (LF already split the line).
  let i = start;
  while (i < end && (data[i] === 0x20 || data[i] === 0x09 || data[i] === 0x0d)) i++;
  if (i < end && data[i] === 0x7b) {
    const line = data.subarray(start, end);
    try {
      const value: unknown = JSON.parse(line.toString("utf8"));
      if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        kept.push(line, LF);
      }
    } catch {
      // malformed line: dropped
    }
  }
  start = end + 1;
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, `${id}.out`), Buffer.concat(kept));
