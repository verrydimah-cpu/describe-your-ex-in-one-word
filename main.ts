import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word that describes an ex, exactly as the brief requires.
// "Tutorial": not the real game — just the level that taught me
// how to play, finished once, and never worth replaying. The real
// relationship is the game that came after it.
const ENTRY = "Tutorial";

// The gate accepts a single text of 1 to 111 characters, and the
// brief demands exactly one word: fail loudly if that ever breaks.
if (ENTRY.length < 1 || ENTRY.length > 111 || /\s/.test(ENTRY)) {
  throw new Error("entry must be exactly one word of 1-111 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
