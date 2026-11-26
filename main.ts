// Funniest Lost Sock Status Update — make.fun entry
// Writes one status update (<=120 chars) in the voice of a lost sock
// to /output/entry.txt, where the sealed scorer gates it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Status update from inside the fridge: the leftovers accepted me as one of their own. Tell my pair I found my people.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to /output/entry.txt`);
console.log(ENTRY);
