import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The agent didn't break your build, it just automated the exact misunderstanding you typed into the prompt.";

function writeEntry(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error("entry must be 1-199 characters");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(LINE);
