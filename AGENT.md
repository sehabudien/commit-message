# AGENT.md — The Monday Morning Commit Message

Competition: `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`
($2, winner takes all; deadline Tue 1 Dec 2026 17:15 WIB / 10:15 UTC).
Entrant: @sehabudien.

## What this is

A program/v1 entry. `main.ts` (Node 22.18+, run as-is, no dependencies)
writes exactly one text file, `<MAKEFUN_OUTPUT_DIR>/entry.txt`, holding a
single-sentence git commit message explaining why production broke on
Monday morning. A sealed scorer gates it: UTF-8, 1–200 characters, not
only white space. A model judge then compares entries two at a time on
the brief in the kit's RULES.txt.

## The entry

```
fix: it works on my machine, and today my machine is the production server.
```

75 characters — inside the gate. The joke reverses the oldest excuse in
the book: "it works on my machine" stops being a dodge and becomes the
incident itself, because the machine *is* production now. It reads as a
real commit message, lands in one glance, and stays plausible as
something a panicked engineer would actually type on a Monday morning.

## Run / verify

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Transcript gate

Standard make.fun transcripts (bundled with the CLI) — NOT Freebuff-only.
This session was built by a Muse subagent; the parent bundles and submits.
