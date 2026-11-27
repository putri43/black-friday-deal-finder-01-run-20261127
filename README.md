# DealScope — Black Friday Deal Finder 2026

A static deal finder for Black Friday / Cyber Monday 2026: 41 real deals (36 products)
checked on 27–28 Nov 2026, each with its store, sale price, usual price, discount, store link,
check date and named source. The same product is compared across stores where it is sold
at more than one (AirPods Pro 3 at Amazon / Walmart / Best Buy; Apple Watch SE 3 at Amazon /
Walmart; Nintendo Switch 2 bundle at Amazon / Walmart), the list sorts best deal first, and
every deal carries an honest verdict:
TRUE LOW (record / all-time low, evidence on the card), STRONG (big cut, not a record low)
or TODAY ONLY (a one-day, in-store offer), plus an audit score out of 100. A Fake-Sale Audit
flags the three "was" prices that are inflated comparison values, and a cross-store gaps
strip shows where switching stores saves the most. Search and filters by category, store and
discount work; nothing is fetched from the network.

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/putri43/black-friday-deal-finder-01-run-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/putri43/black-friday-deal-finder-01-run-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## Running

```sh
python3 -m http.server --directory app 8080
# open http://localhost:8080
```

Views: `#/` all deals, best deal first · `#/compare` same product across stores ·
`#/deals50` 50% off or more · `#/audio` Audio category.

## Handing in (program)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## How deals were checked

Every price was read on 27–28 Nov 2026 from the store named on the card, or from a deals
source naming that store: 9to5Mac, 9to5Toys, The Verge, Tom's Guide, TechRadar, dealnews,
Digital Trends, HotHardware, Slickdeals,
AppleInsider, iddeya.com, That Shopping Chick, TrendThread Black Friday Diary (updated
27 Nov 2026), SammyGuru. Prices move hourly on Black Friday — the site says to confirm at checkout.
