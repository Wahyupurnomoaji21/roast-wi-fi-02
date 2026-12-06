# Roast Your Wi-Fi — v2

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Wahyupurnomoaji21/roast-wi-fi-02/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Wahyupurnomoaji21/roast-wi-fi-02/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

## Entry

> My Wi-Fi buffers at the final scene of every film — it already knows the ending and charges me rent to keep it hostage.

**119 characters** — one line, no trailing newline.

## How to run

Requires Node 22.18 or later (the grader runs Node 22.23.4, which runs TypeScript directly).

```sh
node main.ts
```

The program writes the roast to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or to `/output/entry.txt` when that variable is unset. It validates the line first (1–180 characters, a single line, not only whitespace) and reads the file back to confirm the written bytes match the roast exactly.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## About

A one-line roast of a Wi-Fi network that always stalls on the final scene of a film — it knows the ending and ransoms it back. Built for the make.fun bounty [One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6), where a judge reads roast lines two at a time and the funniest burn takes the pool ($2 prize, free entry).

## License

MIT — see [LICENSE](LICENSE).
