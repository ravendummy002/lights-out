// One Line, Lights Out — one line for the moment the lights go
// out and the machines keep watch. make.fun entry for
// u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny and a little eerie: the house is dark, the
// router blinks alone, and somewhere a fridge hums a song nobody
// taught it. "Sleep well — the machines are keeping watch" is
// the goodnight of a house that never sleeps.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Lights out. The house is dark, the router blinks by itself, and somewhere a fridge hums a song nobody taught it. Sleep well — the machines are keeping watch.";

const TOP = 200;

if (line.length < 1 || line.length > TOP) {
  throw new Error(`line must be 1-${TOP} characters; got ${line.length}`);
}
const parts = line.split("\n");
if (parts.length !== 1 || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
