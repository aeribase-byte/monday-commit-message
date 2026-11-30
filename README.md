# The Monday Morning Commit Message

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/aeribase-byte/monday-commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/aeribase-byte/monday-commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

The entry, a commit message in the style of a Monday-morning incident report:

```
fix(prod): production broke at 9am because the weekend cron job read the calendar, saw Monday, and quit on the spot
```

Why it should win: it reads like a real commit message — the `fix(prod):` prefix, the 9am timestamp, the deadpan cause — and then the cron job itself gives up on Mondays, which is exactly how every on-call engineer feels at the start of the week. The joke lands in one breath and the format sells it.

## Run it

```sh
node main.ts
```

The program checks the line against the bounty gate (1–200 characters) and writes it to `/output/entry.txt`.

## Verification

Local run with Node v24: wrote 115 chars to `/output/entry.txt`; the file is byte-for-byte the entry line above, valid UTF-8, no trailing newline, and within the 1–200 character gate.

[View the bounty on make.fun](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
