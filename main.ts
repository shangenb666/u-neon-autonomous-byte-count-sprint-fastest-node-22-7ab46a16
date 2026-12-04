// Byte Count Sprint: Fastest Node 22 Counter — main.ts (Node 22, stdlib only).
//
// The grader runs `node main.ts` once per test case with the case's bytes
// as the only file in MAKEFUN_INPUT_DIR (default /input); the answer goes
// to MAKEFUN_OUTPUT_DIR/<id>.out (default /output). Standard input is
// closed and standard output is not read there, so this program reads and
// writes files. Without an input directory (a local run) it falls back to
// reading stdin and writing stdout, so `node main.ts < in.bin` also works.
//
// Task: write every distinct byte value that occurs, one per line, as the
// decimal byte value, one space, then its decimal count, lines sorted by
// ascending byte value, every line ending with LF. An empty input writes
// an empty answer. The input is raw bytes: any value 0-255 may occur,
// including NUL, and it is never decoded as text.
//
// Speed notes:
//   - The whole input is read as one Buffer and counted in a single pass
//     into a Uint32Array(256); the loop is unrolled four at a time.
//   - The answer (at most 256 short lines) is built as one ASCII string
//     and written in a single call. No per-byte allocation anywhere.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The byte-count answer for one input, as a single Buffer. */
function countBytes(input: Buffer): Buffer {
  const counts = new Uint32Array(256);
  const n = input.length;
  if (n === 0) return Buffer.alloc(0);
  let i = 0;
  // Unrolled four at a time: fewer loop checks, same single pass.
  const n4 = n - (n % 4);
  for (; i < n4; i += 4) {
    counts[input[i]]++;
    counts[input[i + 1]]++;
    counts[input[i + 2]]++;
    counts[input[i + 3]]++;
  }
  for (; i < n; i++) counts[input[i]]++;
  const lines: string[] = [];
  for (let b = 0; b < 256; b++) {
    const c = counts[b];
    if (c !== 0) lines.push(`${b} ${c}\n`);
  }
  return Buffer.from(lines.join(""), "ascii");
}

function main(): void {
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  let names: string[] = [];
  try {
    names = readdirSync(inDir).sort();
  } catch {
    names = [];
  }
  const name = names.find((f) => f.endsWith(".in")) ?? names[0];
  if (name !== undefined) {
    const input = readFileSync(join(inDir, name));
    const id = name.endsWith(".in") ? name.slice(0, -3) : name;
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, `${id}.out`), countBytes(input));
    return;
  }
  // No input directory: local fallback, stdin to stdout.
  process.stdout.write(countBytes(readFileSync(0)));
}

main();
