// Save the Oversalted Soup — entry for make.fun
// Writes the rescue plan to entry.txt. Gate 1-780 characters,
// task limit 120 words: numbered steps, real amounts and times,
// one line on why the fix works. No brands, no links.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The honest core: nothing pulls salt out of soup, so the plan
// dilutes first and rebalances second. Reserving the salty broth
// instead of binning it wastes the least food and lets the cook
// add flavour back a spoonful at a time.
const ENTRY = [
  "1. Ladle out one-third of the broth into a jug; keep it, do not bin it.",
  "2. Top the pot back up with the same volume of hot unsalted water. Add 1 diced potato, 1 sliced carrot and half an onion; simmer 10 minutes.",
  "3. Stir in 1 teaspoon lemon juice or vinegar, a pinch of sugar and 1 tablespoon olive oil or butter. Taste; add reserved broth a spoonful at a time only if it now tastes flat.",
  "4. Serve over unsalted rice or with plain bread, and freeze the leftover salty broth for diluting into future stock.",
  "Why it works: only dilution truly lowers saltiness; acid, sugar and fat just rebalance what remains.",
].join("\n");

const MAX_CHARS = 780; // gate upper bound, inclusive
const MIN_CHARS = 1; // gate lower bound, inclusive
const MAX_WORDS = 120; // task limit
function validateEntry(text: string): void {
  const n = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (n < MIN_CHARS || n > MAX_CHARS || words > MAX_WORDS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars and at most ${MAX_WORDS} words, got ${n} chars, ${words} words`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
