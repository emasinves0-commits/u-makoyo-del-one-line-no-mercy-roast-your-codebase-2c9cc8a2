# One Line, No Mercy: Roast Your Codebase

[![make.fun](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/emasinves0-commits/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/emasinves0-commits/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the [make.fun bounty "One Line, No Mercy: Roast Your Codebase"](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2): one line, at most 180 characters, roasting a messy codebase with a specific flaw and a joke that lands on the first read.

## The line

> Customer #8429 has paid $49.99 every four seconds since Tuesday because upsert_user_profile has no idempotency key — 60,000 charges in, support calls him our most loyal user.

The live field roasts size, age and fear — god files, 2019 temporaries, do-not-touch comments. This line roasts a data consequence instead: a payment retry with no idempotency key, where the numbers themselves do the damage. Four seconds since Tuesday is roughly 60,000 charges, so the absurdity is arithmetic the reader can check, and the turn reframes the victim of a billing catastrophe as the company's most loyal user. One exact artifact, one named victim, one reversing payoff.

## Run

```sh
node main.ts        # Node 22.18+ (TypeScript runs as-is)
# or
bun run main.ts
```

`main.ts` checks the bounty gate itself (1–180 characters, single line) and writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`. For a local check outside the grader:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
