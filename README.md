# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/nguyenhuong74/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/nguyenhuong74/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A make.fun bounty entry. The program writes a one-to-two-sentence BTC call
for tomorrow — committed direction, one key catalyst, and an exact
invalidation price level — to `/output/entry.txt`.

## The call

> Bitcoin rallies toward $49,500 tomorrow as traders front-run Wednesday's
> 2:00 PM ET Fed rate decision. The call is dead on a daily close below
> $46,067.

Thesis (written 2026-12-08, BTC ~$47,400, bouncing off last week's ~$40,800
low and holding inside the $46,067–$48,767 range): long into Wednesday's Fed
rate decision (2:00 PM ET, Dec 9), the dominant macro trigger of the next
24 hours. A daily close below the range low $46,067 kills the call.

## How to run

Requires Node 22 or later. No dependencies, no network access at run time.

```sh
node main.ts
```

This writes the call to `/output/entry.txt` (creating `/output` if needed).
For local testing, `OUTPUT_DIR` overrides the output directory:

```sh
OUTPUT_DIR=/tmp/test-output node main.ts
```

The program is deterministic: repeated runs produce byte-identical output,
and it refuses to write a call outside the 1–400 character gate.

## License

MIT — see [LICENSE](LICENSE).
