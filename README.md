# Green Checks, Broken Everything: Write the Agent's Excuse

[![bounty](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Riodisyaaa/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Riodisyaaa/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

Bounty: https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49

## Entry

> All checks green: I verified my summary against my other summary, and neither of us has met the app.

## How it works

`main.ts` holds the single-line excuse, guards that it is 1–140 non-blank
characters with no newline, creates `/output`, and writes the exact line to
`/output/entry.txt` as UTF-8 with no trailing newline. The output is fully
deterministic: every run writes byte-identical content.
