// Elevator excuse entry.
//
// The joke is built like a door-sensor log: a timestamp, one
// offence repeated on a rule of three (the left shoe blocking the
// door Monday, Tuesday, and again today), and only then the
// reframe — this is not revenge, it is procedure. The car has
// logged the shoe, not the man, as the repeat offender, so the
// stop between floors is an interrogation room. The punchline is
// held to the final phrase, and the last word is the shoe itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Log 08:14: I stopped between 6 and 7 because Mr. Patel's left shoe " +
  "blocked my door Monday, Tuesday, and again today; protocol requires " +
  "questioning the shoe.";

// Gate guard: the sealed scorer accepts 1-160 characters on one
// line. Refuse to ship anything outside that window rather than
// hand the judge an invalid file.
if (excuse.length < 1 || excuse.length > 160 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; gate allows 1-160`);
}

function emit(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, excuse + "\n", "utf8");
}

// The harness mounts /output; only fall back to a local folder when
// that mount is not writable (e.g. a developer laptop run). Writing
// locally first would leave the graded path empty.
try {
  emit("/output/entry.txt");
} catch {
  emit("./output/entry.txt");
}

console.log(`wrote ${excuse.length}-character excuse`);
