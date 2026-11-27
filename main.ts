// Invent a Word We Need — u-deranalabs-invent-a-word-we-need-17a020e0
// The entry is one coined word plus a one-line definition (<=140 chars).
// This program writes that text to /output/entry.txt, the only artifact
// the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";

// showerwit: the perfect comeback that only arrives in the shower, long
// after the conversation ended. English borrowed French's "l'esprit de
// l'escalier" for the staircase version; the shower version had no name.
const ENTRY =
  "showerwit (n.) \u2014 the perfect reply that comes to you in the shower, hours after the conversation ended.";

// The gate only accepts UTF-8 text of 1 to 140 characters, not only
// whitespace — refuse to write anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate at ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
