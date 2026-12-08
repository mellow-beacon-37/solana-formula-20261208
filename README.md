# solana-formula-20261208

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/mellow-beacon-37/solana-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/mellow-beacon-37/solana-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

The 06:00 UTC Solana Desk — a daily research formula that turns Solana's public market, derivatives, on-chain, DeFi and news data into exactly one of four outcomes (ACT, WATCH, STAND DOWN, or NO ALERT). Eight scored checks — price and regime, volume and volatility, derivatives, on-chain activity, DeFi and stablecoin flows, sentiment and news, model synthesis, and the alert decision — combine into a weighted composite with a two-confirmation rule, a trend filter, quiet-Sunday and violent-day loops, and a circuit breaker. Thresholds are stated as multiples of 30-day medians or fixed percentages, and the formula closes with a worked example on real 8 December 2026 data (SOL about $59.50, composite -0.60, decision: STAND DOWN).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This prints the formula to stdout and writes it to `./out/entry.txt`. Node 22 or later, zero dependencies, no network access, deterministic output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7yd20ms9&utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>
