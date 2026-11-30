// Entry for the make.fun bounty "The Monday Morning Commit Message".
// A commit message that blames the weekend cron job for Monday's outage,
// written to /output/entry.txt. The bounty gate allows 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const commitMessage =
  "fix(prod): production broke at 9am because the weekend cron job read the calendar, saw Monday, and quit on the spot";

// The gate: one line, between 1 and 200 characters long. A real commit
// message stays short, and the bounty rejects anything outside that range,
// so the check runs before anything is written to disk.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

if (commitMessage.length < MIN_LENGTH || commitMessage.length > MAX_LENGTH) {
  console.error(
    `entry rejected: ${commitMessage.length} chars, gate requires ${MIN_LENGTH}-${MAX_LENGTH}`,
  );
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, commitMessage, "utf8");
console.log(`wrote ${commitMessage.length} chars to ${outPath}`);
