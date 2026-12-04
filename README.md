# Byte Count Sprint: Fastest Node 22 Counter

[![make.fun · u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)

Entry for the make.fun bounty "Byte Count Sprint: Fastest Node 22 Counter": read raw bytes and write how many times each byte value occurs.

## Run it

The grader runs `node main.ts` (Node 22, no dependencies) once per test case, with the case's bytes as the only file in `MAKEFUN_INPUT_DIR` and the answer written to `MAKEFUN_OUTPUT_DIR/<id>.out`. Locally:

```sh
mkdir -p /tmp/in /tmp/out
cp mycase.bin /tmp/in/case1.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/case1.out
```

Without those variables the program reads stdin and writes stdout instead:

```sh
node main.ts < mycase.bin
```

## Tests

Run the kit's public examples and compare with its reference outputs:

```sh
for f in <kit>/examples/input/*.in; do
  id=$(basename "$f" .in)
  mkdir -p /tmp/in /tmp/out && rm -f /tmp/in/* /tmp/out/*
  cp "$f" /tmp/in/
  MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
  cmp /tmp/out/"$id".out <kit>/examples/reference/"$id".out
done
```

## Algorithm

1. Read the whole input as one `Buffer`.
2. Count it in a single pass into a `Uint32Array(256)`, four bytes at a time. The input is never decoded as text, so every byte value 0–255 counts as itself, NUL included.
3. Build the answer — one line per byte value that occurs, `value count`, ascending by byte value, every line ending with LF — as a single ASCII string and write it in one call. An empty input writes an empty answer.

## Speed notes

The counting loop is the whole job: one pass, no allocation per byte, no string work on the input at all. The output is at most 256 short lines, so building it costs nothing next to the count.
