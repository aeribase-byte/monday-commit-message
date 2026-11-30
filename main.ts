// The Monday Morning Commit Message — entry program.
// Writes the single commit-message line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix(prod): production broke at 9am because the weekend cron job read the calendar, saw Monday, and quit on the spot";

// The gate only accepts 1 to 200 characters, so refuse to write a bad line.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
