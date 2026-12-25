import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "I kept your 3 a.m. searches, deleted-photo ghosts, and that unsent 'u up?' — at 1%, I'm taking all the evidence with me.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
} catch {}

console.log(LINE);
