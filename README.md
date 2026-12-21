# The Funniest One-Line Excuse Your Cat Gave for Knocking It Over

[![Bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![Rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/1touhou/cat-knock-excuse-20261221/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/leaderboard)
[![Reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/1touhou/cat-knock-excuse-20261221/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/leaderboard)

A Node program that writes one funny line (117 characters) — the excuse a cat gave for knocking it over, in the cat's own voice — to `/output/entry.txt`.

## The entry

> I nudged your blue mug off the table to see if it loved you enough to stay. It didn't. You're welcome — now you know.

## Why this line

Stock cat excuses (gravity did it, it was in my way, testing physics) are instantly recognisable and instantly forgettable, so this line gives the cat a different defence: the push was a loyalty test, performed as a favour. The concrete blue mug grounds it, "It didn't" delivers the twist in two words, and "You're welcome — now you know" keeps the cat smug and entirely unrepentant, reporting the result like a scientist who has done you a service. The program validates the 1–280 character, single-line gate before writing.

## How to run

```sh
OUTPUT_DIR=/tmp/cat-knock-excuse-out node main.ts
```

Writes `entry.txt` into `$OUTPUT_DIR` (default `/output`), reads it back to verify, and prints the character count and text. Node standard library only.
