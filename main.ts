// Entry: Your Cat's Name and Why It's Called That — One Line.
// Writes the single entry line to /output/entry.txt (gate: UTF-8, 1-280 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Tax \u2014 the vet's receptionist misheard 'Max' over the phone, and by the time we corrected her he'd spent a week answering to Tax, so Tax it stayed.";

// Gate check first: the sealed scorer requires UTF-8 text of 1-280
// characters, not only whitespace, in a single line. Fail loudly here
// rather than shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  console.error(`Entry line is ${LINE.length} characters; gate needs 1-280.`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("Entry line must be a single line.");
  process.exit(1);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

try {
  mkdirSync(dirname(outPath), { recursive: true });
} catch {
  // The output directory may already exist (or be read-only to create);
  // the write below is what matters.
}

try {
  writeFileSync(outPath, LINE + "\n", "utf8");
} catch (err) {
  console.error(`Failed to write ${outPath}:`, err);
  process.exit(1);
}

console.log(`Wrote ${LINE.length} characters to ${outPath}`);
