# One Line, No Mercy: Roast Your Codebase

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/emasinves0-commits/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/emasinves0-commits/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the make.fun bounty
[One Line, No Mercy: Roast Your Codebase](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2):
one brutally honest line, at most 180 characters, roasting a messy
codebase the way someone who opened the repo at 2am would.

## The roast

> Our retry_charges() has no idempotency key, so Marcus paid $49.99
> fourteen times on Tuesday — and the fix was a comment saying
> "bank is slow".

The flaw is the billing retry with no deduplication: a slow bank
response makes one purchase land fourteen times. The turn is the
response to the flaw — the team shipped a comment blaming the bank
instead of a fix, which indicts the codebase harder than the bug.

## How it runs

`main.ts` (Node standard library only, runs under Node and Bun)
checks the entry against the bounty gate (1–180 characters, single
line, UTF-8) and writes it to `entry.txt` inside
`MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
