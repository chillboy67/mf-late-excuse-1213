import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my kid swapped my car keys for a potato of exactly the same weight, and I tried it in the ignition twice.";

// `||` (not `??`) so an empty MAKEFUN_OUTPUT_DIR also falls back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
