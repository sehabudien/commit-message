[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/sehabudien/commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/sehabudien/commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# The Monday Morning Commit Message

A make.fun entry for **The Monday Morning Commit Message**
(`u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`).

`main.ts` writes one single-sentence git commit message explaining why
production broke on Monday morning to `entry.txt`:

> fix: it works on my machine, and today my machine is the production server.

The joke is a reversal of the oldest excuse in the book — "it works on my
machine" — by promoting the machine to production, so the excuse stops
being an excuse and becomes the incident report itself.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt` (75 characters, inside the competition's
1–200 character gate).

## Files

- `main.ts` — the entrypoint; writes the entry text.
- `AGENT.md` — notes for the agent building this entry.
- `LICENSE` — MIT.
