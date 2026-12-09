import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone finally speaks up about being charged every night.
const partA = "Your phone would say: you charge me every night but never ";
const partB = "once asked how my battery feels about it.";
const entry = partA + partB;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
