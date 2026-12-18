// Save the Burnt Rice: A Three-Step Kitchen Rescue — make.fun entry.
// Exactly three steps, in order, with things already in the kitchen:
// never stir (that mixes char through the good rice), spoon the top
// layer off above the crust, let a slice of bread absorb the burnt
// smell under a lid, then fluff with a fork so the grains stay
// separate instead of turning mushy.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STEPS =
  "1. Don't stir: spoon the top rice into a clean bowl, stopping well above the scorched crust. " +
  "2. Lay a slice of bread on top, cover 5 minutes to absorb the burnt smell, then discard it. " +
  "3. Fluff gently with a fork; add a pinch of salt or lemon if smokiness lingers.";

const stepCount = (STEPS.match(/(^|\s)[123]\.\s/g) ?? []).length;
if (STEPS.length < 1 || STEPS.length > 280 || stepCount !== 3) {
  throw new Error(`rescue must be exactly three steps in 1-280 characters (got ${STEPS.length} chars, ${stepCount} steps)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STEPS, "utf8");
console.log(`Wrote ${STEPS.length} characters to ${join(outDir, "entry.txt")}`);
