# Call the Bitcoin number

[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/emasinves0-commits/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/emasinves0-commits/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

make.fun entry for `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`.

The program writes one Bitcoin price call to `/output/entry.txt`: one
exact BTC/USD price for 00:00 UTC on 8 December 2026 plus one sentence
of reasoning naming the driver behind the number.

## The call

> Bitcoin trades at $40,701 at 00:00 UTC on 8 December 2026.
> Front-running Wednesday's expected 25bp hike, Monday desks trigger
> the stops of the 77% of retail long paying +0.0115% funding,
> burning out midway through the $40,590-$40,812 cluster:
> ($40,590+$40,812)/2=$40,701.

Four mechanisms converge on the number:

1. **Catalyst** — the Fed rate decision on Wednesday 9 December, with
   the market expecting a 25bp hike; Monday 7 December is a pure
   positioning session with no major US data, so desks front-run the
   hike by cutting risk.
2. **Positioning** — 77% of retail accounts are still long after a
   ~41% monthly flush, and funding is still positive (+0.0115% per
   8h): longs are paying to hold an over-leveraged book. That is the
   fuel a squeeze burns.
3. **Level** — the modelled long-liquidation cluster sits at
   $40,590-$40,812, just under the $40,833 flush low; the call pins
   the cluster midpoint, ($40,590+$40,812)/2 = $40,701.

Spot anchor at build time: $43,361 (Binance BTC/USDT, 01:52 UTC on
6 December 2026). The derivation depends on the cluster levels, not
on the anchor, so ordinary weekend drift does not stale it.

## Run

```
node main.ts        # Node 22.18+ (TypeScript runs as-is)
bun main.ts         # Bun
```

Writes `/output/entry.txt` (override with `OUTPUT_PATH`). The program
validates its own output (1-280 chars, one line, named moment, exact
price, one reasoning sentence) before writing.
