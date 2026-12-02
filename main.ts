import { mkdirSync, writeFileSync } from "node:fs";

// TIDEBOUND - a one-line game pitch.
// The program writes exactly one pitch line (1-140 characters) to
// /output/entry.txt, with no trailing newline, so the text the judge
// reads is byte-for-byte the pitch below.
const PITCH =
  "TIDEBOUND: the last lighthouse keeper fishes crashed starships out of a living sea - every wreck you raise rewrites the tide.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);
