import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave's excuse: it still spins, but the heater has quit.
// The twist: it wasn't demoted, it was *promoted* — now it just supervises
// the spinning and delegates the heating to nobody in particular.
const LINE =
  "I'm not broken — I got promoted to management, so now I supervise the spinning and delegate the heating.";

// Guard: the entry must be exactly one line, 1–280 chars, non-blank.
// Fail loudly instead of writing an invalid entry.
if (!LINE.trim()) {
  throw new Error("entry line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} chars, over the 280-char limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
