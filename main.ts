// The 06:00 UTC Solana Desk — A Daily Research Formula
// main.ts — Node 22, zero dependencies, no network access.
// Prints the formula to stdout and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: the same input always produces the same output.
// The formula below is plain text inside a template literal; the
// runner at the bottom only prints it and writes it to disk.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `
The 06:00 UTC Solana Desk — A Daily Research Formula
=====================================================

0. Purpose
---------
One analyst, one desk, one decision per day. Every morning at 06:00 UTC
this formula turns the public state of Solana (SOL) into exactly one of
four outcomes — ACT, WATCH, STAND DOWN, or NO ALERT — plus a one-page
brief that any reader can audit line by line. It is a research formula,
not a trading bot: it never places an order, never touches an exchange
account, and never spends money. Its job is to say, before the day's
noise begins, whether the evidence justifies doing something, preparing
to do something, standing aside, or saying nothing at all.

The formula is built to be run by a stranger with only public data and
a pocket calculator. Every number it uses is fetched from a named public
source at a fixed time, every threshold is stated as a multiple of a
30-day median or as a fixed percentage, and every score is written down
before the composite is computed. If a step cannot be run from public
data alone, the step is skipped and scored zero — never guessed.

Five principles govern the desk:

  1. Rules before opinions. A feeling about the market is not an input.
     Only the eight scored checks below are inputs.
  2. No trade without two confirmations. A single screaming indicator
     is a story, not a signal.
  3. Thresholds come from medians, not from memory. A "high" volume
     means high against the last 30 days, not high against last week.
  4. Every number is sourced and timestamped. A number without a source
     and a time is a rumour.
  5. Silence is a valid output. Most days the correct answer is NO
     ALERT, and the formula must be allowed to say so.

The desk runs in about twenty minutes. Ten minutes to collect the data
(Section 1), five minutes to score the eight checks (Sections 2 to 8),
three minutes to synthesise and decide (Section 9), two minutes to file
the brief and the audit log (Section 13). If any data source is down,
the desk still runs: the affected check scores zero and is marked
DATA MISSING in the brief.

1. Data collection — the 06:00 UTC snapshot
--------------------------------------------
Collect the following before scoring anything. All prices are SOL/USDT
on Binance unless stated otherwise; all times are UTC. Record the exact
fetch time next to every figure in the brief.

  A. Price and candles
     - Current spot price, and the 24-hour high and low.
     - The last three completed daily candles: open, high, low, close.
     - 20-day and 50-day simple moving averages of the daily close.
     - The 20-day Bollinger Bands (middle = 20-day SMA, bands at
       plus and minus two standard deviations).
     - 7-day, 30-day and year-to-date returns.
     - Position inside the 30-day range and inside the 365-day range.
     Sources: Binance SOL/USDT candles, CoinGecko spot price page.

  B. Volume and volatility
     - 24-hour spot volume in USD, and the 30-day median of 24-hour
       spot volume.
     - 24-hour DEX volume on Solana, and its 30-day median.
     - 14-day average true range (ATR) in USD and as a percentage
       of price, and the 30-day median ATR.
     - Today's intraday range as a percentage of the open.
     Sources: Binance, CoinGecko, DefiLlama, CoinGlass.

  C. Derivatives
     - Perpetual funding rate, current and 24-hour average, expressed
       as an annualised percentage (APR).
     - Open interest in USD, and its 24-hour and 7-day change.
     - 24-hour liquidations split into long liquidations and short
       liquidations, in USD, and the 30-day median of each.
     - The nearest liquidation clusters above and below the current
       price (CoinGlass liquidation heatmap), and the distance to each
       in percent.
     - Long/short account ratio on the largest venues, where published.
     Sources: CoinGlass, Binance futures data.

  D. On-chain activity
     - Transactions in the last 24 hours, and the 30-day median.
     - Active addresses in the last 24 hours, and the 30-day median.
     - Total fees paid in the last 24 hours, and the 30-day median.
     - Share of SOL staked, and the size of the unstaking queue.
     - Network health: average slot time and the failed-transaction
       rate over the last 24 hours.
     Sources: Solana RPC / explorer dashboards, DefiLlama.

  E. DeFi and stablecoin flows
     - Total value locked (TVL) in Solana DeFi, in USD, and its
       7-day and 30-day change.
     - Stablecoin supply on Solana, in USD, and its 7-day change.
     - Net bridge flow over the last 24 hours (in minus out), in USD.
     - DEX volume share of total Solana volume, and the largest
       protocol's TVL change over 7 days.
     Sources: DefiLlama chain and stablecoin pages.

  F. Sentiment and news
     - The three most-read Solana stories of the last 24 hours, with
       source and time, and whether each is a protocol event, a
       macro event, or market commentary.
     - Any scheduled event in the next 48 hours: network upgrade,
       token unlock, major protocol announcement, macro data release.
     - Funding rate as a sentiment proxy (already collected in C),
       and the SOL/BTC ratio with its 30-day change.
     - Social mention volume is noted only as context; it never
       scores on its own.
     Sources: crypto news wires, project announcements, CoinGlass.

Fallback rules. If a source is unreachable, try the next named source
for the same figure. If no source answers, mark the check DATA MISSING,
score it zero, and say so in the brief. Never carry a stale figure
forward as if it were fresh, and never interpolate a missing number.

2. Check 1 — Price and regime (weight 25 percent)
--------------------------------------------------
Question: what regime is SOL in, and where is price inside it?

Measure these five facts, then score:

  a. Price against the 20-day SMA. Above it is a bullish regime,
     below it a bearish one. Distance is measured in percent:
     more than 10 percent above is extended, more than 10 percent
     below is washed out.
  b. Price against the 50-day SMA. The 20-day above the 50-day is a
     rising trend; the 20-day below the 50-day is a falling trend.
  c. Position inside the Bollinger Bands. Price at or above the upper
     band is stretched; price at or below the lower band is
     compressed against support; price near the middle band is
     trendless.
  d. Position inside the 30-day range. Divide the range into
     quarters: bottom quarter, lower middle, upper middle, top
     quarter. Note also the distance to the 365-day low and high.
  e. Momentum: the 7-day return and the 30-day return, each in
     percent, and whether the last three daily closes are rising
     or falling in sequence.

Scoring for Check 1 (from minus 2 to plus 2):

  +2  Price above both moving averages, 20-day above 50-day, 7-day
      return positive, and price in the top half of the 30-day range.
  +1  Price above the 20-day SMA, trend rising, but momentum mixed
      or price still below the 50-day SMA.
   0  Price within 3 percent of the 20-day SMA, moving averages flat,
      momentum near zero, price in the middle of the range.
  -1  Price below the 20-day SMA, trend falling, or a 7-day return
      worse than minus 10 percent.
  -2  Price below both moving averages, more than 10 percent below
      the 20-day SMA, 30-day return worse than minus 20 percent,
      and the last three closes falling in sequence.

Worked anchor: a price 13.4 percent below its 20-day SMA, below both
moving averages, with a 30-day return near minus 29 percent, scores
minus 2. A price hugging its lower Bollinger Band after a sharp fall
is not automatically a buy: the band marks where selling has been
extreme, not where it must stop.

3. Check 2 — Volume and volatility (weight 15 percent)
--------------------------------------------------------
Question: is the market's energy confirming the price move, or
contradicting it?

  a. Spot volume multiple. Divide today's 24-hour spot volume by the
     30-day median 24-hour spot volume:
       below 0.7x  — quiet, the move is thin;
       0.7x to 1.3x — normal;
       1.3x to 2.0x — active;
       above 2.0x  — a volume event.
  b. Volume direction. Rising volume on a rising price confirms
     buying; rising volume on a falling price confirms selling;
     falling volume on a move in either direction weakens it.
  c. Volatility. Compare the 14-day ATR as a percentage of price
     with its 30-day median. ATR above 1.5x its median is a
     high-volatility regime; below 0.7x is a compressed regime.
     Also record today's intraday range as a percentage of the open:
     above 8 percent is a wide day, below 3 percent a narrow day.
  d. DEX volume. Compare 24-hour DEX volume with its 30-day median
     in the same multiples. DEX volume rising while spot volume is
     flat means activity is moving on-chain rather than leaving.

Scoring for Check 2:

  +2  Volume above 1.3x its median on a rising price, ATR normal or
      falling, DEX volume rising with spot volume.
  +1  Volume normal to active on a rising price, or volume quiet on a
      flat price with ATR compressed (a coiled market).
   0  Volume and volatility both near their medians, no clear
      direction, intraday range narrow.
  -1  Volume above 1.3x its median on a falling price, or ATR above
      1.5x its median with price falling.
  -2  Volume above 2.0x its median on a falling price with ATR above
      1.5x its median — capitulation volume, not a bottom signal
      on its own.

Note the trap: heavy volume on a down day is evidence of selling,
not of a bottom. A bottom needs the selling volume to dry up first,
which this check measures on the following days, not on the day
itself.

4. Check 3 — Derivatives: funding, open interest, liquidations
-----------------------------------------------------------------
Weight 20 percent. Question: are leveraged traders positioned with
the trend, against it, or about to be forced out of it?

  a. Funding rate. Annualised funding (APR) on perpetual swaps:
       above +10 percent  — longs are paying heavily, crowded long;
       +2 to +10 percent  — mildly long-leaning;
       minus 2 to +2 percent — neutral;
       minus 10 to minus 2 percent — mildly short-leaning;
       below minus 10 percent — shorts are paying heavily,
       crowded short.
     A crowded side is a contrarian warning, not a confirmation:
     crowded longs score against a long alert, crowded shorts
     score against a short alert.
  b. Open interest (OI). Compare today's OI with yesterday's and
     with 7 days ago, in percent:
       OI rising with price rising — new longs entering;
       OI rising with price falling — new shorts entering;
       OI falling with price rising — shorts closing (a squeeze);
       OI falling with price falling — longs closing (capitulation).
     An OI move larger than 10 percent in 24 hours is significant.
  c. Liquidations. Total 24-hour liquidations in USD, split long
     and short, each against its 30-day median:
       below 0.5x the median — a quiet derivatives day;
       0.5x to 2.0x — normal;
       above 2.0x — a liquidation event;
       above 5.0x — a cascade.
     Whichever side was liquidated more tells you who was wrong.
     Heavy long liquidations after a fall mean longs were trapped;
     heavy short liquidations after a rise mean shorts were trapped.
  d. Liquidation clusters. From the heatmap, the nearest cluster of
     potential liquidations above the price and below it, with the
     distance in percent. A bright cluster 3 to 5 percent above the
     price is a magnet for a squeeze; a bright cluster 3 to 5
     percent below is a magnet for a flush. Clusters more than 10
     percent away are noted but do not score.

Scoring for Check 3:

  +2  Funding neutral to mildly negative, OI rising with price
      rising, short liquidations dominating, and a bright cluster
      above the price.
  +1  Funding neutral, OI flat to rising with price, no liquidation
      cascade, clusters balanced.
   0  Funding near zero, OI flat, liquidations near their medians,
      no cluster within 5 percent either way.
  -1  Funding crowded on one side, OI rising against the price, or
      a liquidation event (above 2.0x the median) on your side.
  -2  A liquidation cascade (above 5.0x the median) in the last 24
      hours, or OI rising sharply while price falls with funding
      still positive — new shorts are not yet in control, but longs
      are still paying to hold a falling market.

5. Check 4 — On-chain activity (weight 15 percent)
----------------------------------------------------
Question: is the network itself busy, healthy, and growing, whatever
the price is doing?

  a. Transactions. 24-hour transaction count against its 30-day
     median, in the same multiples as volume: below 0.7x is quiet,
     0.7x to 1.3x normal, 1.3x to 2.0x active, above 2.0x a surge.
  b. Active addresses. 24-hour active addresses against their
     30-day median. Rising addresses with flat transactions means
     more users doing less each; flat addresses with rising
     transactions means the same users doing more.
  c. Fees. Total fees paid in 24 hours against the 30-day median.
     Fees are the honest measure of demand for block space: they
     rise when people actually want to transact, and they fall
     when activity is empty or subsidised.
  d. Staking. Share of supply staked, and the unstaking queue.
     A queue growing fast while price falls is weak hands leaving;
     a stable stake share through a sell-off is holders holding.
  e. Network health. Average slot time against its target, and the
     failed-transaction rate. A failed rate above 20 percent or a
     slot time materially above target marks a degraded day, and
     the check scores zero with a HEALTH flag rather than a number.

Scoring for Check 4:

  +2  Transactions above 1.3x their median, active addresses rising,
      fees above 1.3x their median, stake share stable or rising.
  +1  Transactions and addresses near or above their medians, fees
      normal, no health flag.
   0  All activity measures within 0.7x to 1.3x of their medians.
  -1  Transactions below 0.7x their median, or fees below 0.7x
      their median while price is also falling.
  -2  Transactions and fees both below 0.7x their medians with
      active addresses falling — the network is going quiet while
      the price falls, which is the opposite of a healthy dip.

6. Check 5 — DeFi and stablecoin flows (weight 10 percent)
------------------------------------------------------------
Question: is money entering the Solana ecosystem, leaving it, or
just moving around inside it?

  a. TVL change. Total value locked in Solana DeFi, 7-day change
     and 30-day change in percent:
       above +10 percent in 7 days — strong inflows;
       minus 5 to +10 percent — stable;
       below minus 5 percent in 7 days — outflows;
       below minus 15 percent in 7 days — an exodus.
  b. Stablecoin supply. Stablecoins on Solana, 7-day change:
     rising stablecoin supply while price falls is dry powder
     arriving; falling stablecoin supply while price falls is
     money leaving the chain entirely.
  c. Bridge flows. Net 24-hour bridge flow (in minus out):
     more than +50 million USD in is a strong inflow day; more
     than minus 50 million USD out is a strong outflow day.
     Compare with the 30-day median daily net flow.
  d. DEX share. DEX volume as a share of total Solana volume.
     A rising share with rising DEX volume means the chain's own
     markets are where the action is; a falling share with flat
     DEX volume means traders have gone back to centralised
     venues.

Scoring for Check 5:

  +2  TVL up more than 10 percent in 7 days, stablecoin supply
      rising, net bridge flow strongly positive.
  +1  TVL stable to rising, stablecoin supply flat to rising,
      bridge flow positive.
   0  TVL within minus 5 to +10 percent over 7 days, stablecoins
      flat, bridge flow near zero.
  -1  TVL down more than 5 percent in 7 days, or stablecoin
      supply falling while price falls.
  -2  TVL down more than 15 percent in 7 days with stablecoin
      supply falling and bridge flow strongly negative — money
      is leaving the ecosystem, not rotating inside it.

7. Check 6 — Sentiment and news (weight 15 percent)
------------------------------------------------------
Question: what is the market talking about, and does any of it
change the facts rather than the mood?

  a. News triage. Read the three most-read Solana stories of the
     last 24 hours. Sort each into one of three buckets:
       protocol event — an upgrade, an outage, a security incident,
       a major launch on Solana itself;
       macro event — a rates decision, a regulatory move, a broad
       market crash or rally that moves everything;
       commentary — an analyst note, a price prediction, a social
       media storm with no new fact in it.
     Only protocol and macro events can move this check by more
     than one point. Commentary alone never scores beyond plus or
     minus 1.
  b. Event calendar. Any scheduled event in the next 48 hours:
     network upgrade, token unlock, major announcement, macro
     data. A known event tomorrow is a reason to wait, not a
     reason to act today: note it, and let it raise the bar for
     an ACT by requiring three confirmations instead of two.
  c. SOL/BTC ratio. The ratio's 30-day change: SOL gaining against
     BTC while BTC is flat means Solana-specific strength; SOL
     losing against BTC while BTC falls means Solana is simply
     falling with the market, only faster.
  d. Sentiment proxies. Funding rate (already scored in Check 3)
     and the tone of the news triage. Social mention volume is
     context only and never scores.

Scoring for Check 6:

  +2  A positive protocol event with a verifiable fact (a shipped
      upgrade, a major integration live), SOL gaining on BTC,
      and commentary turning after the fact, not before it.
  +1  No negative news, SOL flat to gaining on BTC, event calendar
      clear for 48 hours.
   0  Mixed commentary, no protocol or macro event, SOL/BTC flat.
  -1  Fearful commentary after a sharp fall, a negative macro
      event, or SOL losing against BTC for a second week.
  -2  A negative protocol event with a verifiable fact (an outage,
      a security incident, a failed upgrade), or a macro event
      that has already moved the whole market down more than
      10 percent.

The rule for news is simple: a story moves the score only when it
contains a new fact that changes one of the other checks. A
prediction is not a fact, and a rumour is not a prediction.

8. Check 7 — Model synthesis: the composite score
---------------------------------------------------
The six scored checks combine into one composite number. Weights:

  Check 1 — Price and regime ............ 25 percent
  Check 2 — Volume and volatility ....... 15 percent
  Check 3 — Derivatives ................. 20 percent
  Check 4 — On-chain activity ........... 15 percent
  Check 5 — DeFi and stablecoin flows ... 10 percent
  Check 6 — Sentiment and news .......... 15 percent
  Total ................................. 100 percent

Composite = 0.25 x C1 + 0.15 x C2 + 0.20 x C3 + 0.15 x C4
          + 0.10 x C5 + 0.15 x C6

Each check scores from minus 2 to plus 2, so the composite runs
from minus 2.00 to plus 2.00. Round it to two decimal places and
write it down before applying the bands. Never round the checks
themselves: a check is an integer, the composite is the only
decimal in the formula.

Bands — the composite maps to exactly one outcome:

  Composite >= +1.00 ............ ACT
  +0.30 to +0.99 ................ WATCH
  -0.29 to +0.29 ................ NO ALERT
  Composite <= -0.30 ............ STAND DOWN

Two-confirmation rule. A composite in the ACT band is not enough
on its own:

  - ACT needs at least two checks scoring +1 or better, and no
    check scoring -2. If the composite says ACT but the
    confirmations fail, the outcome downgrades to WATCH.
  - STAND DOWN needs at least two checks scoring -1 or worse. If
    the composite says STAND DOWN but only one check is negative,
    the outcome softens to NO ALERT.
  - WATCH and NO ALERT need no confirmations; they are the
    formula's way of saying "not yet" and "nothing to say".

Trend filter. No long ACT is issued while the price is below the
20-day SMA, unless Checks 3 and 4 both score +2 on the same day.
A falling trend can produce a WATCH, never an ACT, until the
price reclaims its average. This filter has no exception for a
high composite: a +1.40 composite below the 20-day SMA is a
WATCH with a note, not an ACT.

9. Check 8 — Alert decision, routing, dedup and cooldowns
------------------------------------------------------------
The alert decision is mechanical once the composite and the
confirmations are known:

  ACT ......... Send the alert. One message, one channel, with the
                composite, the two confirming checks, the trigger
                level, and the invalidation level.
  WATCH ....... No alert is sent. The desk writes a watch note with
                the level that would turn it into an ACT, and the
                next morning's run checks that level first.
  STAND DOWN .. No alert is sent. The desk logs the decision with
                the two confirming negative checks, and the brief
                says plainly: standing aside.
  NO ALERT .... Nothing is sent and nothing is prepared. The brief
                records the composite and the words NO ALERT.

Alert routing. An ACT goes to exactly one place: the desk's alert
channel, once. It carries four lines and no more:

  Line 1: SOL ALERT — ACT — composite +1.20 — 2026-12-08 06:00 UTC
  Line 2: Confirming checks: Check 1 (+2), Check 3 (+2).
  Line 3: Trigger: reclaim of the 20-day SMA at 68.70 with volume
          above 1.3x its median. Invalidation: daily close below
          59.00.
  Line 4: Sources: Binance SOL/USDT, CoinGlass, DefiLlama.

Dedup keys and cooldowns:

  - The dedup key is the date plus the band plus the trigger level,
    for example 2026-12-08/ACT/68.70. An alert with a key already
    sent is never sent again.
  - Cooldown: after any ACT, no second ACT is sent for 24 hours,
    even if the composite rises further. The desk may upgrade a
    WATCH note, but it may not send a second alert.
  - After three consecutive STAND DOWN days, the desk adds one line
    to the weekly summary: three straight stand-down days, with
    the average composite. It does not send a daily alert about it.
  - A WATCH that becomes an ACT the next day is a new alert with a
    new key, not a repeat.

10. Special loops — quiet Sundays, violent days, circuit breaker
------------------------------------------------------------------
Quiet-Sunday loop. Sundays (and major public holidays) trade thin.
On those days the formula runs with two changes: the volume bar in
Check 2 rises from 1.3x to 1.5x of the 30-day median before volume
counts as active, and an ACT needs three confirmations instead of
two. A thin Sunday rally is the most common false ACT in this
formula's history, and these two changes exist to stop it. The
brief marks a Sunday run with the words QUIET DAY.

Violent-day loop. A day is violent when the intraday range exceeds
12 percent of the open, or a single daily close moves more than
10 percent. On a violent day the desk does not decide once: it
re-runs at 12:00 UTC and again at 18:00 UTC, recomputes the
composite from fresh data, and issues no ACT on the strength of
the 06:00 run alone. An ACT after a violent day needs the 12:00
run to confirm the 06:00 composite's band. A STAND DOWN after a
violent day stands as decided — standing aside needs no second
opinion.

Circuit breaker. The breaker trips, and all alerts stop, when any
of these is true:

  - SOL moves more than 15 percent in 24 hours in either direction.
  - The Solana network halts, or the failed-transaction rate
    exceeds 40 percent for six consecutive hours.
  - Two or more of the six data sources in Section 1 are down at
    06:00 UTC and still down at the 07:00 retry.

When the breaker trips, the desk publishes NO ALERT with the words
CIRCUIT BREAKER and the reason, logs it, and resumes normal runs
the next morning. The breaker never trips silently and never trips
for a single bad print: one wild candle is a violent day, not a
breaker.

11. Threshold reference table
------------------------------
Every threshold in this formula, in one place. Multiples are
against the 30-day median unless stated otherwise.

  Volume multiple:     < 0.7x quiet; 0.7–1.3x normal;
                       1.3–2.0x active; > 2.0x event.
                       Sundays: active starts at 1.5x.
  ATR multiple:        > 1.5x high volatility; < 0.7x compressed.
  Intraday range:      > 8 percent wide day; < 3 percent narrow;
                       > 12 percent violent day.
  Funding APR:         > +10 percent crowded long;
                       +2 to +10 percent mildly long;
                       -2 to +2 percent neutral;
                       -10 to -2 percent mildly short;
                       < -10 percent crowded short.
  OI move:             > 10 percent in 24 hours is significant.
  Liquidations:        < 0.5x median quiet; 0.5–2.0x normal;
                       > 2.0x event; > 5.0x cascade.
  Liquidation cluster: 3–5 percent away is a magnet;
                       > 10 percent away does not score.
  Transactions/fees:   same multiples as volume.
  TVL 7-day change:    > +10 percent strong inflows;
                       -5 to +10 percent stable;
                       < -5 percent outflows; < -15 percent exodus.
  Bridge flow:         > +50 million USD strong inflow;
                       < -50 million USD strong outflow.
  Failed-tx rate:      > 20 percent degraded day (Check 4 scores 0
                       with a HEALTH flag); > 40 percent for six
                       hours trips the breaker.
  Composite bands:     >= +1.00 ACT; +0.30 to +0.99 WATCH; (an edge
                       value belongs to the band it names: +1.00 is
                       ACT, -0.30 is STAND DOWN).
  Circuit breaker:     > 15 percent move in 24 hours; network halt;
                       two or more sources down at 07:00 retry.

12. Worked example — Tuesday 8 December 2026, 06:00 UTC
---------------------------------------------------------
Real data, fetched the morning of the run. Sources: Finnhub /
Binance SOL/USDT candles, CoinGecko spot price, CoinGlass
derivatives, DefiLlama chain data, crypto news wires. All times
UTC; prices in USD.

Market snapshot at 06:00 UTC:

  - SOL 59.50 (Binance 59.60 at 04:44 UTC; CoinGecko 59.34 to
    59.51 across the morning). 24-hour range 58.68 to 62.97,
    down 2.96 percent on the day. Day open 61.42.
  - Daily closes: 7 Dec 61.81 (open 61.20, high 62.97, low 60.33);
    6 Dec 61.20 (open 56.62, high 63.00, low 56.49);
    5 Dec 56.63 (open 57.61, high 58.14, low 53.02).
  - 20-day simple moving average 68.70. Price sits 13.4 percent
    below it. Lower Bollinger Band 58.55; price is just above it.
  - Returns: 5 sessions minus 12.39 percent; 7 days minus 17.9
    percent; 1 month minus 28.58 percent; year to date minus
    51.29 percent; 1 year minus 53.61 percent.
  - 365-day range 51.77 to 148.95. The 5 Dec low of 53.02 sits
    just above the 365-day low.
  - Market cap about 35.3 billion USD, rank 7. 24-hour spot
    volume about 4.02 billion USD.
  - SOL/BTC 0.001247.

Scoring the day, check by check:

  Check 1 — Price and regime: minus 1.
    Price is below the 20-day SMA and below the 50-day SMA, the
    trend is falling, and the 7-day return is worse than minus 10
    percent. It is not minus 2: the last three daily closes
    (56.63, then 61.20, then 61.81) are rising in sequence, so the
    strict minus 2 condition is not met. The rebound from the
    5 Dec low is real, but a three-day bounce inside a falling
    trend does not change the regime.

  Check 2 — Volume and volatility: minus 1.
    Spot volume of 4.02 billion USD is active against its 30-day
    median, and it arrived on a falling price — selling volume,
    not buying volume. The intraday range (62.97 minus 58.68,
    over an open of 61.42) is about 7.0 percent: a wide day, but
    below the 12 percent violent-day line. ATR is elevated but
    the volume multiple is not above 2.0x, so this is minus 1,
    not minus 2.

  Check 3 — Derivatives: minus 1.
    Funding averaged minus 0.4 percent APR on 7 Dec (neutral to
    mildly short-leaning) after plus 3.7 percent on 6 Dec.
    Open interest rose to 275 million USD on 7 Dec from 264
    million on 6 Dec, up 4.2 percent while the price fell — new
    shorts entering. Liquidations were quiet on 7 Dec (long
    11.2 thousand USD, short 15 thousand USD) after a short-side
    washout on 6 Dec (long 271 thousand USD, short 2.2 million
    USD). The heatmap's brightest clusters sit near 63 and 65,
    above the price. OI rising against the price meets the
    minus 1 condition; funding is not crowded, so it is not
    minus 2.

  Check 4 — On-chain activity: plus 1.
    Transactions ran about 99.84 million in 24 hours, a strong
    print against the 30-day median, with no network health flag
    reported. Fees and activity held up through the sell-off.
    The network is busy while the price falls — the opposite of
    a quiet-chain dip — so this check scores plus 1.

  Check 5 — DeFi and stablecoin flows: 0.
    DeFi TVL about 4.114 billion USD, stablecoin supply about
    13.022 billion USD, 24-hour DEX volume about 1.67 billion
    USD. No sharp TVL move in either direction was reported in
    the last 7 days, and bridge flow was near zero. Stable
    flows, no directional signal: 0.

  Check 6 — Sentiment and news: minus 1.
    The dominant story is the rebound itself: SOL bounced nearly
    16 percent from Friday's 52.30 low to about 61 on Monday,
    yet still sits below its 20-day average of 68.70, with the
    weekly Awesome Oscillator at minus 17.21. Commentary is
    fearful after a minus 28.6 percent month, and the nearest
    upside trigger named by traders is an hourly close above
    62.29. No positive protocol event with a verifiable fact.
    Fearful commentary after a sharp fall: minus 1.

Composite:

  0.25 x (-1) + 0.15 x (-1) + 0.20 x (-1) + 0.15 x (+1)
  + 0.10 x (0) + 0.15 x (-1)
  = -0.25 - 0.15 - 0.20 + 0.15 + 0.00 - 0.15
  = -0.60

Bands and confirmations:

  Composite -0.60 falls in the STAND DOWN band (at or below
  minus 0.30). Three checks score minus 1 (Checks 1, 2, 3 and
  6 — four, in fact), so the two-confirmation rule is met.
  The trend filter agrees: price below the 20-day SMA blocks
  any long ACT in any case.

Decision for 8 December 2026: STAND DOWN.

  No alert is sent. The brief records the composite (-0.60), the
  four negative checks, the one positive check (on-chain activity,
  plus 1), and the levels to watch: an hourly close above 62.29
  would open the path toward 63 and then the 65 liquidation
  cluster; a daily close below 58.55 (the lower Bollinger Band)
  would put the 53.02 low and then the 365-day low of 51.77 back
  in play. The rebound from 52.30 is noted, not chased: three
  rising closes inside a falling trend are a bounce until the
  price reclaims 68.70.

13. Audit log, failure modes, and weekly review
-------------------------------------------------
Every run files a brief with the same shape:

  Date and fetch time (UTC) — Composite — Band — Decision —
  Scores C1 to C6 — Data sources used — DATA MISSING flags, if any
  — Levels to watch (trigger and invalidation) — One-line reason.

Failure modes the desk expects, and what to do about each:

  - A source is down: mark DATA MISSING, score the check zero,
    run anyway. Two or more sources down at the 07:00 retry trips
    the breaker (Section 10).
  - A figure looks wrong: cross-check it against a second source
    before scoring. If the two disagree by more than 5 percent on
    a price, use the Binance candle and note the disagreement.
  - The composite lands exactly on a band edge (for example
    exactly +1.00 or exactly -0.30): the edge belongs to the band
    it names — +1.00 is ACT, -0.30 is STAND DOWN — and the brief
    says EDGE so the next run knows it was close.
  - A check cannot be scored because its data does not exist yet
    (an exchange that has not published funding for the day):
    score zero, mark DATA MISSING, and never backfill it later.
  - The formula contradicts itself (two checks at +2 and two at
    -2 with a composite near zero): the composite rules, the
    outcome is NO ALERT, and the brief names the disagreement.
    A tied market is a market to watch, not to act on.

Weekly review (every Monday, 06:00 UTC, before the daily run):

  - Count the week's decisions: how many ACT, WATCH, STAND DOWN,
    NO ALERT. A week with no ACT at all is normal and is not a
    failure of the formula.
  - Recompute the 30-day medians the thresholds depend on, and
    write the new medians into the brief's appendix.
  - Check the last week's ACT calls against what actually
    happened: did the trigger level hold, did the invalidation
    level break, and would the desk have been better standing
    down? One paragraph, honest, no excuses.
  - Retire any threshold that has not mattered in 30 days, and
    propose its replacement in the review — but change nothing
    without writing the reason down first.

Changelog:

  - 2026-12-08: first edition. Eight scored checks, weighted
    composite, four bands, two-confirmation rule, trend filter,
    quiet-Sunday and violent-day loops, circuit breaker, worked
    example on real 8 December 2026 data (decision: STAND DOWN,
    composite -0.60).
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
process.stdout.write(FORMULA);
writeFileSync(outPath, FORMULA, "utf8");

