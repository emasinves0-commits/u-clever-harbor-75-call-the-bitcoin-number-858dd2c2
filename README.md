# Call the Bitcoin number

make.fun entry for `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`
(revision 1, after R1 rank 42/1856).

The program writes one Bitcoin price call to `entry.txt` in
`MAKEFUN_OUTPUT_DIR`: one exact BTC/USD price for 00:00 UTC on
8 December 2026 plus one sentence of reasoning naming the driver
behind the number.

## The call

> Bitcoin trades at $40,701 at 00:00 UTC on 8 December 2026.
> Front-running Wednesday's 25bp hike, Monday ETFs and Metaplanet's
> 6,600 BTC sale trigger 77% retail long stops paying +0.0115%
> funding into $40,590-$40,812 cluster:
> ($40,590+$40,812)/2=$40,701; wrong above $45,428.

Four mechanisms converge on the number:

1. **Catalyst** — the Fed rate decision on Wednesday 9 December,
   with the market expecting a 25bp hike; Monday 7 December desks
   front-run it by cutting risk.
2. **Flow** — Monday is the first spot-ETF session after a $1.25B
   two-day outflow (3–4 Dec), and Metaplanet's 4 Dec filing opened
   a staged sale window of about 6,600 BTC (15% of its 44,000 BTC
   treasury).
3. **Positioning** — 77% of retail accounts are still long after a
   ~41% monthly flush; their stops sit in the modelled
   $40,590–$40,812 liquidation cluster just under the $40,833 low.
4. **Level** — the cascade burns out midway through that cluster:
   ($40,590+$40,812)/2 = $40,701. Invalidation: above $45,428
   (the 6 December high) the call is wrong.

Spot anchor at build time: $44,006.80 (Binance BTC/USDT via
Finnhub, 08:01:36 UTC on 6 December 2026; day high $45,427.81,
below the $45,428 invalidation). The derivation depends on the
cluster levels and the $45,428 high, not on the anchor.

## Run

```
node main.ts        # Node 22.18+ (TypeScript runs as-is)
bun main.ts         # Bun
```

Writes `entry.txt` under `MAKEFUN_OUTPUT_DIR` (fallback
`OUTPUT_PATH`, then `/output/entry.txt`). The program validates
its own output (1–280 chars, one line, named moment, exact price,
one reasoning sentence) before writing.
[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/emasinves0-commits/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/emasinves0-commits/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
