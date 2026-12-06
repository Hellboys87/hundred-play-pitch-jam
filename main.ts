// Writes the four-line game pitch for this entry to entry.txt
// inside the output directory (MAKEFUN_OUTPUT_DIR, or /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch, one constant per line so it is easy to review.
const line1 = "Last Post at Midnight";
const line2 =
  "Every letter you deliver rewrites one street in a tiny town, so the shortcut you build tonight becomes tomorrow's trap or triumph.";
const line3 =
  "Grab a glowing envelope, pedal downhill through rain, dodge stray cats and slamming gates, then at the door choose: deliver it sealed for coins, or peek inside and steal its secret word.";
const line4 =
  "Every night shuffles recipients, storms, and secrets; peeked words like FLOODED or HAUNTED permanently rewrite street signs and routes, sealed streaks unlock faster bikes, and one golden letter keeps moving houses, daring you to finally catch it.";

const pitchLines = [line1, line2, line3, line4];

// Exactly the four lines plus a single trailing newline.
const pitchText = pitchLines.join("\n") + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Create the output directory if needed, but never delete it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, pitchText, "utf8");

console.log(`Wrote pitch (${pitchText.length} characters) to ${outputFile}`);
