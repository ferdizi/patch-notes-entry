import * as fs from "node:fs";

// One-line patch note for the Real-Life Patch Notes bounty.
// Deterministic: the same single line is written on every run.
const ENTRY =
  "v2.4.4: fixed room-entry context loss; doorway now snapshots the mission before clearing RAM.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}

// The file holds exactly the one line, no trailing newline, so its
// character count is the entry's character count.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
