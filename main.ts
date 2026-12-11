import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Char 2cm cabbage wedges in 40g foaming butter, untouched 6 minutes a side till edges blacken, then squeeze lemon over: sweet, smoky, steakhouse-rich.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
