# Late-for-Work Excuse — One Line Only

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/satriax30-commits/makefun-late-for-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/satriax30-commits/makefun-late-for-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

A single-line excuse for being late to work, written for the
[One Line Only: The Late-for-Work Excuse Contest](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
on make.fun.

## The entry

> "Late because the lift in Block C stuck for 40 minutes, and Mrs. Tan drilled me on her grandson's times tables."

110 characters. A stuck lift, a named neighbour, forty minutes, and a times-tables
interrogation — the twist lands in the last clause, and the narrator is the butt
of the joke. No traffic, no alarm clock, no flat tyre.

## How it works

`main.ts` (Node 22, stdlib only) writes the line above — deterministically, with
no clock, no randomness, no network, and no secrets — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks before
writing: the entry must be 1–120 characters (counted as Unicode code points),
a single non-blank line, and it re-reads the file after writing to confirm the
bytes on disk match exactly.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
