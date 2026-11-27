// One Word From Your Ex — the word an ex would use to describe me.
//
// "Practice": the sharpest honest word I could pick. Not an insult —
// a sting that lands because it is true. "I was just practice for
// the real one" is the kind of line an ex actually says, it needs
// no explanation, and it is funny precisely because it hurts.
//
// The gate counts every byte of /output/entry.txt (1-24 chars, UTF-8,
// not only whitespace), so the file holds exactly the word: no
// trailing newline, no extra text.
import { mkdirSync, writeFileSync } from "node:fs";

function entryWord(): string {
  // One word, chosen once, returned unchanged by every run.
  return "Practice";
}

const word = entryWord();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
process.stdout.write(word + "\n");
