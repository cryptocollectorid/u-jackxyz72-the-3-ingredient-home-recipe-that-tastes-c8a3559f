// A three-ingredient home recipe that tastes expensive.
//
// The trick is contrast, not cost:
//   1. cabbage — cut into thick wedges so the core holds them together
//      while the flat faces take a hard, dark char;
//   2. butter  — foaming, so it browns and bastes the wedges instead
//      of merely greasing the pan;
//   3. lemon   — squeezed over at the end, its acid cutting the butter
//      and lifting the smoky, caramelised edges.
//
// Leaving the wedges untouched is the whole technique: contact with the
// hot pan is what blackens the edges and makes a cheap vegetable taste
// steakhouse-rich. Serve straight from the pan, spooning the foaming
// butter over, so the lemon hits while the char is still crisp.
// The entry is a single line of at most 160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The three ingredients, in the order they meet the pan. */
const INGREDIENTS = ["cabbage", "butter", "lemon"] as const;

/** Wedge thickness: thick enough to char outside before collapsing. */
const WEDGE_THICKNESS = "2cm";

/** Butter quantity: enough to foam and baste, not to shallow-fry. */
const BUTTER_QUANTITY = "40g";

/** Minutes per side, untouched, so the edges blacken. */
const MINUTES_PER_SIDE = 6;

/** The entry must fit in one short line. */
const MAX_LENGTH = 160;

const line =
  "Char 2cm cabbage wedges in 40g foaming butter, untouched 6 minutes a side till edges blacken, then squeeze lemon over: sweet, smoky, steakhouse-rich.";

if (line.length > MAX_LENGTH) {
  throw new Error(`entry is ${line.length} characters, over the ${MAX_LENGTH} limit`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
for (const ingredient of INGREDIENTS) {
  if (!line.toLowerCase().includes(ingredient)) {
    throw new Error(`entry is missing ingredient: ${ingredient}`);
  }
}
// The quantities named above are the ones promised in the line itself.
for (const detail of [WEDGE_THICKNESS, BUTTER_QUANTITY, `${MINUTES_PER_SIDE} minutes`]) {
  if (!line.includes(detail)) {
    throw new Error(`entry is missing detail: ${detail}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
