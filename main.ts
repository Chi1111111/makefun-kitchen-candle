// A kitchen candle in the mahogany-teakwood mood, mixed from scratch.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "Inspired-by Mahogany Teakwood Kitchen Candle (original blend, not a proprietary formula)",
  "Batch: 200 g soy wax + 20 g fragrance = 220 g total pour for one 75 mm jar.",
  "Fragrance split: 8 g mahogany-type oil + 7 g teakwood-type oil + 5 g cedarwood oil = 20 g.",
  "Wick: one cotton-core wick sized for a 75 mm container, centred and held taut.",
  "1. Melt wax in a double boiler to 70 C; never heat over a direct flame.",
  "2. Cool to 55 C, stir in fragrance for 2 minutes, pour slowly at 50 C.",
  "3. Cure 7 days before the first burn so the scent binds into the wax.",
  "Safety: trim wick to 5 mm, burn max 4 hours, never leave unattended, keep from drafts, children, and pets.",
];
const sheet = formula.join("\n");
if (sheet.length > 1000) throw new Error(`Formula sheet is ${sheet.length} characters; cap 1000.`);
if (8 + 7 + 5 !== 20 || 200 + 20 !== 220) throw new Error("Batch arithmetic is inconsistent.");
if (20 / 200 !== 0.1) throw new Error("Fragrance load should be 10 percent of wax weight.");

const bench = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(bench, { recursive: true });
const label = join(bench, "entry.txt");
writeFileSync(label, sheet + "\n", "utf8");
const poured = readFileSync(label, "utf8").trimEnd();
if (!poured.includes("220 g total") || !poured.includes("Safety:")) {
  throw new Error("Saved sheet is missing its batch total or safety line.");
}
console.log(poured);
console.log(`-- ${poured.length} characters, cured and saved to ${label}`);
