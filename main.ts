// The pettiest thing a piece of software has ever done to a person.
// Writes exactly one line (90 characters, no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My linter renamed data2_final_FINAL_v3 to data, then left a comment saying you're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
