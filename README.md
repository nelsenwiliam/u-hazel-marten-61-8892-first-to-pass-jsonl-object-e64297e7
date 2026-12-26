# JSONL object filter, bytes unchanged

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/nelsenwiliam/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/nelsenwiliam/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

Node 22 program (`main.ts`) for the make.fun bounty
"First to pass: JSONL object filter in Node 22".

It reads the single `.in` file in `/input` (or `MAKEFUN_INPUT_DIR`),
splits the raw bytes at LF only, and writes every line that parses
as a single JSON object back out byte for byte with one LF after it,
to `/output/<id>.out` (or `MAKEFUN_OUTPUT_DIR`). Arrays, other JSON
values, malformed lines and blank lines are dropped. A line whose
first non-whitespace byte is not `{` cannot be an object, so it is
skipped without parsing; everything else is decided by `JSON.parse`,
which follows the RFC 8259 grammar. An empty input still produces an
empty output file.
