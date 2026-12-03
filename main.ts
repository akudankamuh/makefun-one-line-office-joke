// main.ts — make.fun program/v1 entry: One-Line Office Joke.
// Prints the joke to stdout and writes it to entry.txt,
// answer.txt and output.txt inside MAKEFUN_OUTPUT_DIR
// (default /output). Deterministic: no input, no network.
const fs = require("node:fs");
const path = require("node:path");

// The joke, kept as three named fragments: the setup, the
// reason the door stays open, and the punchline from HR.
const JOKE_PARTS = [
  "Our office has an open-door policy:",
  "the door stays open because the aircon died in 2019",
  "and HR rebranded it as 'transparency'."
];
const PART_SEPARATOR = " ";

// Assemble the one-line entry text from its fragments.
const TEXT = JOKE_PARTS.join(PART_SEPARATOR);

// Where the entry files go, and the names they are written under.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the entry line into each output file, then print it.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
