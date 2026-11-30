// The Funniest Gym Excuse — entry program.
// Writes one excuse for skipping the gym today to /output/entry.txt (gate: 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const LINE = "Can't go to the gym today, my watch says I already burned 400 calories, and I don't have the heart to tell it that was me panicking after I hit reply-all.";

const text = LINE.trim();
const length = [...text].length;
if (length < 1 || length > LIMIT) {
  throw new Error(`entry is ${length} chars; the gate allows 1-${LIMIT}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${length} chars to ${join(outDir, "entry.txt")}`);
