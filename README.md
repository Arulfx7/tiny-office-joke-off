# tiny-office-joke-off

[![competition](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Arulfx7/tiny-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Arulfx7/tiny-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

One original office-life joke in exactly one sentence, entered in
[The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
on [make.fun](https://make.fun/).

## The joke

> My manager asked for my five-year plan, so I handed him my calendar: five years of meetings about planning the next meeting.

124 characters — inside the bounty gate of 1–199 characters, exactly one sentence.

## Why this line

The judge weighs office-life subject first, then a genuine laugh from a
surprising turn, then originality and clarity. The setup is a familiar
ritual (the manager asking for a five-year plan); the turn is that the
"plan" is just the calendar, and the punchline lands on the recursion —
five years of meetings about planning the next meeting. No coffee,
printer, or "this meeting could have been an email" cliché, and the
whole joke is readable in one breath.

## Run it

Requires Node 22 or later (the grader runs Node 22.23.4; Node runs
TypeScript directly from 22.6, and 22.18+ needs no flag).

```sh
node main.ts
```

The program writes the joke to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets that variable)
and prints the same sentence to stdout. It is deterministic, uses only
the Node standard library, and makes no network calls.

## Files

- `main.ts` — the entry program (Node 22 stdlib only); includes gate
  guards for the 1–199 character limit and the exactly-one-sentence rule.
- `entry.txt` — reference copy of the exact program output (124 bytes,
  no trailing newline).
- `LICENSE` — MIT.
- `README.md` — this file.
