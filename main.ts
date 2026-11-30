// One-Line Language Roast — writes one roast line to /output/entry.txt.
//
// v2 (revised): no trailing newline, so the file holds exactly the line the
// gate counts (1–160 chars), plus a hard guard that fails loudly if the line
// ever exceeds the cap instead of shipping an invalid entry.
//
// Chosen line (mock field 12 opponents, win rate 1.000, weighted 51/55):
// JavaScript's `typeof null` === "object" — a real, specific quirk every JS
// dev recognises on sight, and an angle far fresher than the usual
// undefined/NaN/coercion jokes. Language is clear from the words alone,
// the punch lands in the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "JavaScript looked at nothing, called it an object, and has been charging us rent on that decision ever since — `typeof null` is 'object'.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`roast line is ${LINE.length} chars, must be 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
