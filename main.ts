import { mkdirSync, writeFileSync } from "node:fs";

// One line of Python that does a real job: a word-frequency counter.
// The __import__ trick keeps it a single expression — no import statement
// needed — and Counter().most_common() does the counting in one call.
const entry =
  "print(__import__('collections').Counter('the quick brown fox jumps over the lazy dog the fox is quick'.split()).most_common(3))";

if (entry.length < 1 || entry.length > 500 || !entry.trim()) {
  throw new Error(`entry must be 1-500 chars, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
