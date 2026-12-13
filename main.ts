// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Revised sharper: the greeting was underdressed, so production
// wardrobe arrived — flags, rollback, and an on-call rotation.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I only added 400 lines of config because 'hello world' felt underdressed — now it has feature flags, a rollback plan, and an on-call rotation.";

if (excuse.length > 300) {
  throw new Error(`line is ${excuse.length} characters, over the 300 limit`);
}
if (excuse.includes("\n")) {
  throw new Error("one excuse, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length}/300 characters)`);
