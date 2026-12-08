// The GPS Has No Idea Where You Are — make.fun one-liner entry.
//
// Writes exactly one joke line, in the voice of a GPS unit speaking to a
// driver who is completely lost, to /output/entry.txt (or $OUTPUT_PATH).
//
// The joke works by escalation: the GPS opens with its usual calm,
// hyper-specific turn-by-turn instructions, then quietly gives up and
// admits it has been improvising since the second exit — the machine's
// cheerful confidence collapsing into an honest confession, in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "In 200 feet, turn left. In 100 feet, turn right. In 50 feet, just pick a direction — I've been guessing since the second exit.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JOKE, "utf8");
console.log(JOKE);
