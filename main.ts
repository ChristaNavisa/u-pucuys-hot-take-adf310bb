import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The agent didn't break your build, it just automated the exact misunderstanding you typed into the prompt.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error("entry must be 1-199 characters");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
