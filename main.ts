// BTC Tomorrow: Sharpest Price Call Wins — entry program.
//
// Thesis (written 2026-12-08, BTC ~$47,400, bouncing off last week's
// ~$40,800 low and holding inside the $46,067-$48,767 range):
// long into Wednesday's Fed rate decision (2:00 PM ET, Dec 9), the
// dominant macro trigger of the next 24 hours. Target $49,500;
// a daily close below the range low $46,067 kills the call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin rallies toward $49,500 tomorrow as traders front-run Wednesday's 2:00 PM ET Fed rate decision. The call is dead on a daily close below $46,067.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: /output/entry.txt must be UTF-8 text of 1-400 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const charCount = [...CALL].length;
if (charCount < 1 || charCount > 400 || CALL.trim().length === 0) {
  console.error(`Invalid call: ${charCount} characters (must be 1-400).`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
