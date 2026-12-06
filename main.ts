import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one unhedged sentence, 83 characters. An agent that cannot
// admit ignorance does not stop — it ships a confident, wrong abstraction.
const TAKE =
  "An agent that can't say 'I don't know' will confidently ship the wrong abstraction.";

// Self-check the gate before writing: UTF-8 text, 1 to 199 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const length = [...TAKE].length;
if (length < 1 || length > 199 || TAKE.trim().length === 0) {
  throw new Error(`invalid entry: ${length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
