// The Microwave's Best Excuse — a one-line comedy entry for make.fun.
//
// Premise I built this around: the turntable still turns and the light
// still comes on, yet dinner comes out cold. Rather than confess that
// the heating side has stopped working, the appliance reframes the
// whole situation as a career move. Spinning becomes supervision,
// and the missing heat becomes somebody else's job — except nobody
// else was ever hired.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse, kept in named beats so each part of the gag is visible.
const DENIAL = "I'm not broken";
const PROMOTION = "I got promoted to management";
const DUTY_KEPT = "I supervise the spinning";
const DUTY_DODGED = "delegate the heating";

// Stitch the beats into the single spoken line the microwave delivers.
// The dash after the denial is the pause before the excuse lands, and
// the "so now" / "and" joins keep it sounding like one breath.
function deliverExcuse(): string {
  return `${DENIAL} — ${PROMOTION}, so now ${DUTY_KEPT} and ${DUTY_DODGED}.`;
}

// Check the finished line against the contest gate before writing it:
// one line only, not blank, and no longer than 280 characters.
function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the excuse came out blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("the excuse must stay on a single line");
  }
  if (text.length > 280) {
    throw new Error(`the excuse runs ${text.length} characters, past 280`);
  }
}

const excuse = deliverExcuse();
checkLine(excuse);

// The microwave gets exactly one line to plead its case, so log nothing
// else to the file — the excuse stands or falls on its own.

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
mkdirSync(dirname(targetFile), { recursive: true });
writeFileSync(targetFile, excuse + "\n", "utf8");
