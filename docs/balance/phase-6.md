# Phase 6 balance

Recorded on 2026-12-06. The owner approved five targets on [the players and reporting ticket](https://github.com/barnabyg/surviveAndGrow/issues/127#issuecomment-7465062753).
They were recorded on [the tuning ticket](https://github.com/barnabyg/surviveAndGrow/issues/128)
before tuning began. The comparison is with the [Phase 5 record](phase-5.md).
A percentage-point difference compares the shares of games directly.

## Confirmation against the approved targets

The [confirmation run](https://github.com/barnabyg/surviveAndGrow/issues/129)
used fresh seeds. Each of 26 players played 400 games on Tavara (1001–1400)
and 50 on Testland (1001–1050). The balance targets apply to Tavara. Testland
checks that the same players can finish a batch on a different country.

| Approved target | Confirmation result | Met |
| --- | --- | --- |
| Chain builder wins 42.5–57.5%, compared with 52.5% in Phase 5. | 204 wins (51%), down 1.5 points. | Yes |
| No defence loses to coups at least 50 points more often than Loyal army. Chain builder, Loyal army and Deterrence each lose at most 5% to first-term coups. | All 400 No defence games ended in coups. Loyal army had none, a 100-point gap. None of the three funded players lost to a coup in any term. | Yes |
| Deterrence encounters incidents in at least 15 points fewer games than Chain builder and wins at least 35%. | 69 games with incidents against 201, a 33-point reduction. Deterrence won 185 games (46.25%). | Yes |
| Workers first wins at most 5 points more often than Chain builder. Each faction makes demands somewhere in the field and refusal costs standing. | Both won 204 games. Across Tavara, farmers put 317 demands, workers 12,711, business 4,364 and the army 2,359. Matched games below check the cost of refusal. | Yes |
| Does nothing and Popularity each win at most 5%. Nobody wins every game. Every game completes on both countries. | Neither won a game. Trader blind to shocks led with 354 wins (88.5%). All 10,400 Tavara games and 1,300 Testland games completed. | Yes |

As in Phase 5, a game finishes its run at victory, defeat or the four-term limit.
A government still in office after 80 quarters counts in its own column and
earns no win. This happened in 126 Tavara games and two Testland games.
The tables round percentages to one decimal. Differences above use counts
before rounding.

## What the players test

The four new players aim to build the same chain of sites. No defence spends nothing on
Defence. Loyal army buys the least whole budget step that would settle the army
at loyal, given current unrest. Deterrence also budgets to keep neighbours short
of hostile one prosperity tier ahead. Spending takes time to change deterrence,
so an incident is still possible. Workers first keeps starting Defence, grants
workers' demands and refuses the other factions. Each player plans tax, relief
and building with that policy in force.

On these seeds, preparing for the next tier reduced exposure to incidents,
but Deterrence won 19 fewer games than Chain builder. The comparison includes
everything the player did to pay for Defence. It cannot assign those lost wins
to a particular tax rise or postponed project.

Workers first measures one way of taking sides. It cannot show that
ignoring each individual faction costs wins. Some scripted players never refuse
a particular demand. To check that part of the target directly,
`tests/sim/dilemmas.test.ts` plays matched games on both countries. The same
quarter with a refusal leaves the asking faction six standing points lower than
the quarter without the demand, for each of the four factions.

## Tuning and attempt log

- **Baseline, Tavara 1–100.** Reused the seven-player run from #127. Chain builder
  won 50% of its games. The sample met every threshold it could test, so the
  candidate for the larger run kept all values unchanged.
- **Final check, Tavara 1–300.** Kept the baseline to check whether its result
  held across more seeds. Chain builder won 49.7%, inside the approved range.
  The other comparisons also held. No simulation value or rule needed changing.
  This was the only tuning run. Its first 100 seeds overlap the baseline.

## Replaying the guide

The [player guide](../playing.md#a-play-through) still uses Tavara seed 1.
The replay confirmed all three endings. Chain builder lost the first election
with 49.3%. Timing trader won in quarter 30. Improver won two elections and
lost the third. The guide now compares the median winning quarters from this
confirmation run. Those medians count wins only.

## Reproducing the runs

Run these commands from the repository root in PowerShell 7 with dependencies
installed and the machine-wide lock script available. The batches ran
in the background, one at a time, on half the processors. The wrapper stops the
process tree at the time limit. The short run used 10,800 seconds. Later runs
used 21,600 seconds. All used the shipped shocks and the four-term limit.

```powershell
function Invoke-Balance($country, $seeds, $players, $name, $seconds = 21600) {
  $env:BALANCE_COUNTRY = $country
  $env:BALANCE_SEEDS = $seeds
  $env:BALANCE_PLAYERS = $players
  $env:BALANCE_TERMS = '4'
  $env:BALANCE_SHOCKS = 'shipped'
  $env:BALANCE_OUT = "node_modules/phase6-$name.md"
  pwsh -NoProfile -File "$HOME/.claude/scripts/run-exclusive.ps1" -TimeoutSec $seconds npm.cmd run balance *> "node_modules/phase6-$name.log"
  if ($LASTEXITCODE) { throw "Balance run failed ($name)" }
}
$players = 'Does nothing,Popularity,Chain builder,No defence,Loyal army,Deterrence,Workers first'
Invoke-Balance tavara 1-100 $players short 10800
Invoke-Balance tavara 1-300 $players tuning
Invoke-Balance tavara 1001-1400 all tavara
Invoke-Balance testland 1001-1050 all testland
Invoke-Balance tavara 1-1 'Chain builder,Timing trader,Improver' replay
```

## Confirmation tables

### Republic of Tavara, seeds 1001-1400, up to 4 terms

| Player | Games | Won | Still in office | Lost the vote | Lost to famine | Lost to a coup | Terms served | Quarter of the win | Prosperity at the end |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| Does nothing | 400 | 0.0% | 0.0% | 4.3% | 95.8% | 0.0% | 1 / 1 / 2 | none | 14.2 / 19.0 / 20.3 |
| Popularity | 400 | 0.0% | 0.0% | 1.8% | 98.3% | 0.0% | 1 / 1 / 1 | none | 7.8 / 13.7 / 17.6 |
| Sensible | 400 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 1 / 4 | none | 23.7 / 33.8 / 34.3 |
| Chain builder | 400 | 51.0% | 0.0% | 49.0% | 0.0% | 0.0% | 1 / 2 / 4 | 32 / 39 / 69 | 21.5 / 42.1 / 43.7 |
| Sensible borrower | 400 | 59.3% | 0.0% | 40.8% | 0.0% | 0.0% | 1 / 2 / 3 | 29 / 36 / 53 | 20.5 / 42.6 / 44.0 |
| Reckless borrower | 400 | 0.0% | 0.0% | 77.3% | 0.0% | 22.8% | 1 / 1 / 2 | none | 29.7 / 42.6 / 44.5 |
| Timing trader | 400 | 87.5% | 0.0% | 12.5% | 0.0% | 0.0% | 1 / 2 / 3 | 28 / 32 / 52 | 23.9 / 43.2 / 44.3 |
| Mine only | 400 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 2 / 4 | none | 19.3 / 38.0 / 40.2 |
| Improver | 400 | 67.3% | 0.0% | 32.8% | 0.0% | 0.0% | 1 / 3 / 4 | 35 / 51 / 78 | 20.4 / 43.1 / 44.6 |
| Unlocker | 400 | 2.8% | 0.0% | 97.3% | 0.0% | 0.0% | 1 / 2 / 4 | 47 / 51 / 70 | 20.4 / 32.2 / 42.3 |
| Prospector | 400 | 22.3% | 2.5% | 75.3% | 0.0% | 0.0% | 1 / 3 / 4 | 32 / 52 / 78 | 18.9 / 39.4 / 43.6 |
| No defence | 400 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% | 1 / 1 / 1 | none | 23.0 / 24.6 / 29.1 |
| Loyal army | 400 | 50.5% | 0.0% | 49.5% | 0.0% | 0.0% | 1 / 2 / 4 | 32 / 39 / 69 | 21.5 / 42.1 / 43.7 |
| Deterrence | 400 | 46.3% | 0.0% | 53.8% | 0.0% | 0.0% | 1 / 2 / 3 | 32 / 38 / 57 | 21.5 / 41.9 / 43.6 |
| Workers first | 400 | 51.0% | 0.0% | 49.0% | 0.0% | 0.0% | 1 / 2 / 4 | 32 / 39 / 69 | 21.5 / 42.1 / 43.7 |
| Relief only | 400 | 0.0% | 0.0% | 99.0% | 0.5% | 0.5% | 1 / 2 / 4 | none | 10.0 / 19.6 / 20.6 |
| Lowest tax | 400 | 0.0% | 0.0% | 11.8% | 50.0% | 38.3% | 1 / 1 / 2 | none | 7.3 / 14.3 / 19.2 |
| Says yes | 400 | 0.0% | 0.0% | 99.5% | 0.0% | 0.5% | 1 / 2 / 4 | none | 10.1 / 20.0 / 20.6 |
| Squeeze then spend | 400 | 0.0% | 12.3% | 82.3% | 0.5% | 5.0% | 1 / 4 / 4 | none | 10.2 / 16.5 / 20.4 |
| Power only | 400 | 0.0% | 0.5% | 99.5% | 0.0% | 0.0% | 1 / 1 / 4 | none | 30.6 / 37.8 / 38.2 |
| Chain by the quay | 400 | 47.3% | 0.0% | 52.8% | 0.0% | 0.0% | 1 / 2 / 3 | 30 / 36 / 56 | 22.5 / 41.9 / 42.9 |
| Borrow and build at once | 400 | 0.0% | 0.0% | 99.3% | 0.0% | 0.8% | 1 / 1 / 1 | none | 35.5 / 42.8 / 43.3 |
| Borrower wary of gluts | 400 | 58.0% | 0.0% | 42.0% | 0.0% | 0.0% | 1 / 2 / 3 | 29 / 36 / 57 | 20.5 / 42.6 / 44.0 |
| Trader blind to shocks | 400 | 88.5% | 0.0% | 11.5% | 0.0% | 0.0% | 1 / 2 / 3 | 28 / 32 / 52 | 23.9 / 43.1 / 44.3 |
| Hover then spend | 400 | 0.0% | 16.3% | 83.5% | 0.3% | 0.0% | 2 / 4 / 4 | none | 11.5 / 19.2 / 21.0 |
| Unlocker holding out | 400 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 2 / 4 | none | 16.6 / 27.0 / 41.1 |

| Player | First-term coups | Restless quarters | Plotting quarters | Hostile quarters | Games with incidents | Incidents | Tax lost | Crossing quarters closed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Does nothing | 0.0% | 0 / 0 / 2 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Popularity | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Sensible | 0.0% | 0 / 0 / 13 | 0 / 0 / 3 | 0 / 0 / 2 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Chain builder | 0.0% | 0 / 0 / 7 | 0 / 0 / 0 | 0 / 6 / 22 | 50.3% | 0 / 1 / 4 | $0.0m / $0.3m / $23.1m | 0 / 1 / 11 |
| Sensible borrower | 0.0% | 0 / 0 / 1 | 0 / 0 / 0 | 0 / 6 / 12 | 41.0% | 0 / 0 / 2 | $0.0m / $0.0m / $13.9m | 0 / 0 / 4 |
| Reckless borrower | 2.0% | 0 / 3 / 14 | 0 / 0 / 7 | 5 / 10 / 30 | 91.5% | 0 / 2 / 6 | $0.0m / $6.0m / $34.5m | 0 / 4 / 18 |
| Timing trader | 0.0% | 0 / 0 / 6 | 0 / 0 / 0 | 0 / 5 / 14 | 51.8% | 0 / 1 / 3 | $0.0m / $0.5m / $23.4m | 0 / 1 / 9 |
| Mine only | 0.0% | 0 / 0 / 9 | 0 / 0 / 0 | 0 / 5 / 47 | 41.3% | 0 / 0 / 8 | $0.0m / $0.0m / $51.6m | 0 / 0 / 23 |
| Improver | 0.0% | 0 / 0 / 9 | 0 / 0 / 0 | 0 / 5 / 24 | 48.3% | 0 / 0 / 4 | $0.0m / $0.0m / $25.5m | 0 / 0 / 12 |
| Unlocker | 0.0% | 0 / 0 / 11 | 0 / 0 / 1 | 0 / 0 / 34 | 28.3% | 0 / 0 / 6 | $0.0m / $0.0m / $26.4m | 0 / 0 / 16 |
| Prospector | 0.0% | 0 / 0 / 13 | 0 / 0 / 1 | 0 / 6 / 34 | 52.8% | 0 / 1 / 9 | $0.0m / $0.8m / $77.5m | 0 / 1 / 27 |
| No defence | 100.0% | 4 / 5 / 8 | 4 / 4 / 7 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Loyal army | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 6 / 22 | 50.5% | 0 / 1 / 3 | $0.0m / $0.4m / $24.4m | 0 / 1 / 8 |
| Deterrence | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 4 / 6 | 17.3% | 0 / 0 / 1 | $0.0m / $0.0m / $13.1m | 0 / 0 / 3 |
| Workers first | 0.0% | 0 / 0 / 7 | 0 / 0 / 1 | 0 / 6 / 22 | 50.3% | 0 / 1 / 4 | $0.0m / $0.3m / $23.1m | 0 / 1 / 11 |
| Relief only | 0.0% | 0 / 0 / 13 | 0 / 0 / 4 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Lowest tax | 30.0% | 3 / 9 / 19 | 0 / 3 / 7 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Says yes | 0.0% | 0 / 0 / 14 | 0 / 0 / 4 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Squeeze then spend | 0.0% | 5 / 38 / 52 | 0 / 0 / 4 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Power only | 0.0% | 0 / 0 / 10 | 0 / 0 / 0 | 0 / 0 / 36 | 21.8% | 0 / 0 / 6 | $0.0m / $0.0m / $21.8m | 0 / 0 / 18 |
| Chain by the quay | 0.0% | 0 / 0 / 6 | 0 / 0 / 0 | 0 / 6 / 25 | 54.5% | 0 / 1 / 5 | $0.0m / $0.5m / $27.2m | 0 / 1 / 15 |
| Borrow and build at once | 0.8% | 6 / 10 / 11 | 0 / 0 / 4 | 12 / 15 / 15 | 98.8% | 0 / 3 / 5 | $0.0m / $14.7m / $30.8m | 0 / 7 / 14 |
| Borrower wary of gluts | 0.0% | 0 / 0 / 5 | 0 / 0 / 0 | 0 / 6 / 23 | 43.0% | 0 / 0 / 4 | $0.0m / $0.0m / $24.4m | 0 / 0 / 11 |
| Trader blind to shocks | 0.0% | 0 / 0 / 6 | 0 / 0 / 0 | 0 / 5 / 14 | 51.3% | 0 / 1 / 3 | $0.0m / $0.4m / $23.4m | 0 / 1 / 9 |
| Hover then spend | 0.0% | 0 / 0 / 13 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Unlocker holding out | 0.0% | 0 / 0 / 11 | 0 / 0 / 1 | 0 / 0 / 24 | 6.8% | 0 / 0 / 4 | $0.0m / $0.0m / $29.3m | 0 / 0 / 12 |

| Player | Farmers at end | Workers at end | Business at end | Army at end |
| --- | --- | --- | --- | --- |
| Does nothing | 50.2% / 54.3% / 56.2% | 47.6% / 47.8% / 47.9% | 54.6% / 54.7% / 60.0% | 43.5% / 53.8% / 54.7% |
| Popularity | 15.9% / 25.4% / 35.7% | 65.9% / 71.9% / 75.8% | 73.8% / 73.8% / 78.7% | 50.2% / 57.5% / 58.1% |
| Sensible | 44.3% / 54.3% / 65.0% | 26.2% / 50.6% / 60.3% | 29.3% / 48.4% / 58.9% | 23.5% / 54.4% / 56.4% |
| Chain builder | 46.1% / 51.6% / 65.4% | 29.2% / 52.1% / 60.9% | 47.8% / 67.8% / 74.3% | 33.6% / 53.4% / 56.4% |
| Sensible borrower | 46.8% / 51.8% / 63.3% | 36.6% / 52.3% / 60.1% | 52.8% / 69.5% / 77.9% | 44.6% / 54.4% / 56.4% |
| Reckless borrower | 41.4% / 49.5% / 63.0% | 22.0% / 55.7% / 69.5% | 35.2% / 47.7% / 57.5% | 16.7% / 50.8% / 56.7% |
| Timing trader | 47.2% / 55.4% / 72.3% | 27.5% / 51.1% / 60.5% | 49.5% / 70.2% / 73.4% | 39.9% / 54.8% / 56.4% |
| Mine only | 45.1% / 52.1% / 68.2% | 27.6% / 51.4% / 61.5% | 44.9% / 60.2% / 70.6% | 30.3% / 54.0% / 56.4% |
| Improver | 46.8% / 52.3% / 66.9% | 32.5% / 53.3% / 61.4% | 46.9% / 70.8% / 76.4% | 33.8% / 52.5% / 56.4% |
| Unlocker | 44.7% / 51.6% / 66.7% | 25.7% / 50.6% / 60.4% | 43.9% / 58.6% / 74.2% | 29.3% / 54.4% / 56.4% |
| Prospector | 44.6% / 52.0% / 68.0% | 28.7% / 52.3% / 64.8% | 47.4% / 69.1% / 83.2% | 29.2% / 52.1% / 56.4% |
| No defence | 54.2% / 67.9% / 75.3% | 36.2% / 47.2% / 56.5% | 45.1% / 55.1% / 62.3% | 22.8% / 24.8% / 25.0% |
| Loyal army | 46.1% / 51.6% / 64.0% | 30.2% / 52.0% / 60.9% | 48.1% / 67.5% / 74.3% | 46.1% / 53.8% / 57.9% |
| Deterrence | 45.5% / 50.1% / 61.5% | 28.4% / 48.7% / 57.5% | 47.0% / 64.2% / 72.6% | 54.4% / 86.9% / 97.5% |
| Workers first | 46.1% / 51.6% / 65.4% | 31.6% / 52.1% / 60.9% | 47.8% / 67.8% / 74.3% | 29.8% / 53.4% / 56.4% |
| Relief only | 47.9% / 56.5% / 63.1% | 40.7% / 49.5% / 52.9% | 54.0% / 60.0% / 60.0% | 18.4% / 49.0% / 56.4% |
| Lowest tax | 43.5% / 49.2% / 56.1% | 49.2% / 56.9% / 62.5% | 74.0% / 79.4% / 80.0% | 23.7% / 28.2% / 44.3% |
| Says yes | 47.2% / 56.1% / 62.8% | 41.0% / 49.3% / 52.9% | 50.8% / 56.8% / 60.0% | 17.0% / 52.4% / 56.4% |
| Squeeze then spend | 42.9% / 49.2% / 66.2% | 20.4% / 57.8% / 65.5% | 46.3% / 58.5% / 62.4% | 27.7% / 43.9% / 56.3% |
| Power only | 45.6% / 54.0% / 60.0% | 31.1% / 51.7% / 59.9% | 33.4% / 54.8% / 61.6% | 32.4% / 54.4% / 56.4% |
| Chain by the quay | 47.5% / 52.4% / 57.4% | 28.6% / 50.9% / 61.0% | 48.9% / 66.7% / 73.0% | 36.2% / 53.3% / 56.4% |
| Borrow and build at once | 45.0% / 53.4% / 58.5% | 26.8% / 39.5% / 53.3% | 33.4% / 45.8% / 54.8% | 25.7% / 34.6% / 42.1% |
| Borrower wary of gluts | 47.4% / 51.7% / 63.4% | 36.6% / 52.4% / 59.7% | 45.5% / 69.5% / 77.9% | 35.6% / 54.3% / 56.4% |
| Trader blind to shocks | 47.2% / 56.0% / 72.3% | 27.5% / 51.0% / 60.5% | 49.5% / 70.2% / 73.4% | 39.9% / 54.8% / 56.4% |
| Hover then spend | 45.7% / 58.3% / 66.2% | 29.3% / 50.3% / 64.4% | 29.8% / 49.8% / 61.6% | 24.5% / 50.4% / 54.4% |
| Unlocker holding out | 44.6% / 54.3% / 69.3% | 30.0% / 49.6% / 59.3% | 40.4% / 52.8% / 74.2% | 28.6% / 54.4% / 56.4% |

| Player | Farmers demands | Workers demands | Business demands | Army demands |
| --- | --- | --- | --- | --- |
| Does nothing | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Popularity | 288 / 288 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Sensible | 0 / 0 / 0 | 488 / 488 / 0 | 256 / 256 / 0 | 10 / 10 / 0 |
| Chain builder | 0 / 0 / 0 | 572 / 572 / 0 | 59 / 59 / 0 | 5 / 5 / 0 |
| Sensible borrower | 0 / 0 / 0 | 420 / 420 / 0 | 272 / 272 / 0 | 0 / 0 / 0 |
| Reckless borrower | 25 / 25 / 0 | 366 / 366 / 0 | 455 / 455 / 0 | 154 / 154 / 0 |
| Timing trader | 0 / 0 / 0 | 500 / 500 / 0 | 68 / 68 / 0 | 1 / 1 / 0 |
| Mine only | 0 / 0 / 0 | 583 / 583 / 0 | 138 / 138 / 0 | 11 / 11 / 0 |
| Improver | 0 / 0 / 0 | 445 / 445 / 0 | 58 / 58 / 0 | 2 / 2 / 0 |
| Unlocker | 0 / 0 / 0 | 723 / 723 / 0 | 86 / 86 / 0 | 17 / 17 / 0 |
| Prospector | 3 / 3 / 0 | 652 / 652 / 0 | 72 / 72 / 0 | 18 / 18 / 0 |
| No defence | 0 / 0 / 0 | 286 / 286 / 0 | 33 / 33 / 0 | 261 / 261 / 0 |
| Loyal army | 0 / 0 / 0 | 572 / 572 / 0 | 59 / 59 / 0 | 0 / 0 / 0 |
| Deterrence | 0 / 0 / 0 | 613 / 613 / 0 | 59 / 59 / 0 | 0 / 0 / 0 |
| Workers first | 0 / 0 / 0 | 572 / 572 / 0 | 59 / 0 / 59 | 5 / 0 / 5 |
| Relief only | 0 / 0 / 0 | 8 / 8 / 0 | 0 / 0 / 0 | 26 / 26 / 0 |
| Lowest tax | 1 / 1 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 358 / 358 / 0 |
| Says yes | 0 / 0 / 0 | 4 / 4 / 0 | 0 / 0 / 0 | 13 / 13 / 0 |
| Squeeze then spend | 0 / 0 / 0 | 1622 / 1622 / 0 | 1102 / 1102 / 0 | 1155 / 1153 / 0 |
| Power only | 0 / 0 / 0 | 458 / 458 / 0 | 100 / 100 / 0 | 15 / 15 / 0 |
| Chain by the quay | 0 / 0 / 0 | 507 / 507 / 0 | 69 / 69 / 0 | 3 / 3 / 0 |
| Borrow and build at once | 0 / 0 / 0 | 515 / 515 / 0 | 498 / 498 / 0 | 278 / 278 / 0 |
| Borrower wary of gluts | 0 / 0 / 0 | 426 / 426 / 0 | 267 / 267 / 0 | 1 / 1 / 0 |
| Trader blind to shocks | 0 / 0 / 0 | 505 / 505 / 0 | 70 / 70 / 0 | 1 / 1 / 0 |
| Hover then spend | 0 / 0 / 0 | 1153 / 1153 / 0 | 342 / 342 / 0 | 19 / 19 / 0 |
| Unlocker holding out | 0 / 0 / 0 | 721 / 721 / 0 | 242 / 242 / 0 | 6 / 6 / 0 |

Demand counts are totals put / granted / refused across the batch. A demand still open at the end counts only as put. Hostile quarters count any hostile neighbour once per quarter. Incidents count those lived through, with direct tax lost and the total quarters each crossing was closed. Army stages and hostility are measured at quarter end.

| Player | Highest tier reached | Vote share at the last vote | Treasury at the end | Approval at the end |
| --- | --- | --- | --- | --- |
| Does nothing | Subsistence 100.0% | 42.3% / 45.4% / 50.7% | $0.0m / $0.2m / $0.4m | 39.6% / 46.9% / 49.9% |
| Popularity | Subsistence 100.0% | 36.0% / 41.5% / 44.9% | $0.0m / $1.8m / $2.8m | 36.3% / 48.8% / 53.7% |
| Sensible | Developing 100.0% | 19.4% / 46.3% / 49.9% | $0.0m / $0.4m / $0.9m | 20.0% / 46.6% / 52.6% |
| Chain builder | Subsistence 10.0%, Developing 13.0%, Industrialising 17.0%, Prosperous 60.0% | 19.3% / 50.1% / 60.6% | $0.0m / $1.0m / $82.6m | 17.3% / 43.5% / 52.4% |
| Sensible borrower | Subsistence 20.3%, Developing 15.3%, Industrialising 3.3%, Prosperous 61.3% | 35.1% / 50.9% / 58.9% | $0.0m / $12.5m / $82.3m | 28.1% / 44.5% / 52.9% |
| Reckless borrower | Industrialising 23.3%, Prosperous 76.8% | 5.7% / 46.9% / 57.7% | $0.0m / $0.5m / $76.1m | 5.5% / 41.9% / 52.4% |
| Timing trader | Subsistence 0.5%, Developing 8.0%, Industrialising 1.5%, Prosperous 90.0% | 39.2% / 53.7% / 62.4% | $0.0m / $88.0m / $239.5m | 25.8% / 44.3% / 52.6% |
| Mine only | Subsistence 32.3%, Developing 12.5%, Industrialising 55.3% | 19.6% / 46.7% / 49.9% | $0.0m / $0.4m / $0.9m | 19.4% / 46.9% / 52.4% |
| Improver | Subsistence 4.0%, Developing 20.0%, Industrialising 5.8%, Prosperous 70.3% | 35.4% / 51.6% / 58.0% | $0.0m / $23.2m / $79.9m | 19.4% / 43.4% / 52.4% |
| Unlocker | Subsistence 19.0%, Developing 45.0%, Industrialising 33.3%, Prosperous 2.8% | 17.2% / 46.7% / 52.4% | $0.0m / $0.5m / $68.9m | 17.6% / 46.7% / 52.7% |
| Prospector | Subsistence 11.8%, Developing 23.8%, Industrialising 39.8%, Prosperous 24.8% | 24.0% / 48.5% / 60.3% | $0.0m / $0.7m / $76.5m | 15.7% / 46.6% / 54.9% |
| No defence | Subsistence 100.0% | none | $17.6m / $54.6m / $82.6m | 45.0% / 50.5% / 55.0% |
| Loyal army | Subsistence 10.0%, Developing 13.0%, Industrialising 17.3%, Prosperous 59.8% | 17.9% / 50.1% / 60.6% | $0.0m / $0.9m / $82.6m | 15.6% / 43.5% / 52.4% |
| Deterrence | Subsistence 10.0%, Developing 16.0%, Industrialising 18.0%, Prosperous 56.0% | 17.4% / 49.6% / 60.6% | $0.0m / $0.8m / $81.0m | 14.9% / 42.8% / 52.4% |
| Workers first | Subsistence 10.0%, Developing 13.0%, Industrialising 17.0%, Prosperous 60.0% | 19.7% / 50.1% / 60.6% | $0.0m / $1.2m / $82.6m | 17.3% / 43.5% / 52.4% |
| Relief only | Subsistence 100.0% | 28.6% / 47.6% / 54.1% | $0.0m / $0.3m / $1.7m | 25.9% / 48.3% / 52.5% |
| Lowest tax | Subsistence 100.0% | 38.8% / 49.8% / 56.4% | $0.1m / $0.3m / $0.4m | 38.1% / 50.0% / 57.8% |
| Says yes | Subsistence 100.0% | 27.3% / 47.4% / 51.9% | $0.0m / $0.4m / $79.4m | 23.8% / 48.0% / 52.6% |
| Squeeze then spend | Subsistence 100.0% | 38.8% / 48.9% / 55.7% | $34.8m / $202.0m / $502.3m | 18.6% / 48.9% / 52.9% |
| Power only | Developing 77.0%, Industrialising 23.0% | 19.1% / 46.6% / 50.7% | $0.0m / $0.4m / $0.9m | 21.4% / 46.9% / 52.3% |
| Chain by the quay | Subsistence 10.3%, Developing 8.3%, Industrialising 24.0%, Prosperous 57.5% | 24.2% / 49.8% / 59.9% | $0.0m / $0.9m / $85.6m | 20.5% / 42.2% / 52.3% |
| Borrow and build at once | Prosperous 100.0% | 11.1% / 22.0% / 30.9% | $0.0m / $35.4m / $75.4m | 12.4% / 22.1% / 31.7% |
| Borrower wary of gluts | Subsistence 22.0%, Developing 13.8%, Industrialising 4.0%, Prosperous 60.3% | 35.1% / 50.7% / 58.9% | $0.0m / $12.3m / $83.3m | 18.2% / 44.5% / 52.9% |
| Trader blind to shocks | Subsistence 0.5%, Developing 8.0%, Industrialising 1.5%, Prosperous 90.0% | 40.2% / 54.0% / 62.3% | $0.0m / $88.8m / $245.7m | 25.8% / 44.4% / 52.6% |
| Hover then spend | Subsistence 100.0% | 17.9% / 47.0% / 57.4% | $0.0m / $0.4m / $12.6m | 20.8% / 47.0% / 56.9% |
| Unlocker holding out | Subsistence 70.3%, Developing 18.3%, Industrialising 11.5% | 23.0% / 47.4% / 49.9% | $0.0m / $0.3m / $1.0m | 20.4% / 48.0% / 52.6% |

| Player | Borrowed | Bailed out | Bailouts in a game | Win held back by the debt test | Debt burden at the end | Highest debt burden |
| --- | --- | ---: | --- | --- | --- | --- |
| Does nothing | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Popularity | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Sensible | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Chain builder | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Sensible borrower | $60.0m / $70.0m / $160.0m | 0.0% | none | never | 0% / 0% / 26% | 27% / 37% / 45% |
| Reckless borrower | $525.0m / $865.0m / $1055.0m | 44.5% | 1 / 1 / 1 | 68.3%, 0 of 273 won later, waiting 1 / 1 / 8 quarters | 0% / 152% / 638% | 193% / 829% / 1230% |
| Timing trader | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Mine only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Improver | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Unlocker | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Prospector | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| No defence | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Loyal army | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Deterrence | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Workers first | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Relief only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Lowest tax | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Says yes | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Squeeze then spend | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Power only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Chain by the quay | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Borrow and build at once | $925.0m / $1010.0m / $1105.0m | 0.0% | none | 99.3%, 0 of 397 won later, waiting 1 / 8 / 8 quarters | 54% / 280% / 631% | 87% / 282% / 631% |
| Borrower wary of gluts | $30.0m / $70.0m / $160.0m | 0.0% | none | never | 0% / 0% / 29% | 15% / 37% / 45% |
| Trader blind to shocks | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Hover then spend | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |
| Unlocker holding out | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 0% / 0% / 0% |

| Player | Grain imported | Grain exported | Trade income | Trade spending | Failed harvests abroad met | Ore gluts met | Droughts met | Floods met |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Does nothing | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 30.0%, 0 / 0 / 2 | 35.0%, 0 / 0 / 2 | 97.8%, 0 / 2 / 5 | 58.8%, 0 / 1 / 5 |
| Popularity | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 26.0%, 0 / 0 / 2 | 33.0%, 0 / 0 / 2 | 95.0%, 0 / 2 / 5 | 59.0%, 0 / 1 / 5 |
| Sensible | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 62.3%, 0 / 1 / 5 | 68.0%, 0 / 1 / 6 | 98.8%, 0 / 4 / 17 | 88.3%, 0 / 2 / 12 |
| Chain builder | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 76.0%, 0 / 1 / 5 | 82.0%, 0 / 1 / 5 | 100.0%, 1 / 6 / 17 | 96.3%, 0 / 3 / 9 |
| Sensible borrower | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 66.5%, 0 / 1 / 4 | 73.5%, 0 / 1 / 4 | 99.8%, 0 / 5 / 15 | 92.3%, 0 / 2 / 9 |
| Reckless borrower | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 54.8%, 0 / 1 / 4 | 64.0%, 0 / 1 / 3 | 98.3%, 0 / 4 / 9 | 84.8%, 0 / 2 / 8 |
| Timing trader | 0kt / 75kt / 374kt | 90kt / 870kt / 1593kt | $17.8m / $185.8m / $356.9m | $0.0m / $18.2m / $97.7m | 69.0%, 0 / 1 / 3 | 76.8%, 0 / 1 / 4 | 99.8%, 0 / 5 / 13 | 94.3%, 0 / 2 / 10 |
| Mine only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 70.3%, 0 / 1 / 5 | 76.0%, 0 / 1 / 5 | 99.8%, 0 / 6 / 15 | 91.5%, 0 / 2 / 12 |
| Improver | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 83.8%, 0 / 1 / 6 | 87.3%, 0 / 2 / 6 | 100.0%, 2 / 8 / 17 | 98.0%, 0 / 4 / 11 |
| Unlocker | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 77.5%, 0 / 1 / 6 | 81.0%, 0 / 1 / 6 | 100.0%, 1 / 7 / 16 | 95.0%, 0 / 3 / 10 |
| Prospector | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 85.3%, 0 / 1 / 6 | 87.8%, 0 / 2 / 7 | 100.0%, 2 / 9 / 19 | 97.0%, 0 / 4 / 14 |
| No defence | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 29.8%, 0 / 0 / 2 | 39.5%, 0 / 0 / 2 | 93.0%, 0 / 2 / 6 | 67.5%, 0 / 1 / 4 |
| Loyal army | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 76.0%, 0 / 1 / 5 | 82.0%, 0 / 1 / 5 | 100.0%, 1 / 6 / 17 | 96.3%, 0 / 3 / 9 |
| Deterrence | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 75.5%, 0 / 1 / 5 | 81.8%, 0 / 1 / 5 | 100.0%, 1 / 6 / 17 | 96.3%, 0 / 3 / 9 |
| Workers first | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 76.0%, 0 / 1 / 5 | 82.0%, 0 / 1 / 5 | 100.0%, 1 / 6 / 17 | 96.3%, 0 / 3 / 9 |
| Relief only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 77.5%, 0 / 1 / 5 | 80.5%, 0 / 1 / 6 | 100.0%, 2 / 7 / 17 | 94.3%, 0 / 3 / 9 |
| Lowest tax | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 43.8%, 0 / 0 / 3 | 48.8%, 0 / 0 / 3 | 97.8%, 0 / 3 / 7 | 77.3%, 0 / 1 / 5 |
| Says yes | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 74.5%, 0 / 1 / 5 | 80.3%, 0 / 1 / 7 | 100.0%, 1 / 7 / 17 | 90.8%, 0 / 3 / 10 |
| Squeeze then spend | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 90.5%, 0 / 2 / 6 | 92.8%, 0 / 3 / 7 | 99.8%, 0 / 11 / 21 | 98.3%, 0 / 5 / 12 |
| Power only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 62.8%, 0 / 1 / 5 | 69.3%, 0 / 1 / 6 | 99.3%, 0 / 4 / 19 | 88.3%, 0 / 2 / 12 |
| Chain by the quay | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 73.0%, 0 / 1 / 5 | 78.0%, 0 / 1 / 5 | 99.8%, 0 / 6 / 13 | 94.0%, 0 / 3 / 9 |
| Borrow and build at once | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 52.8%, 0 / 1 / 3 | 58.5%, 0 / 1 / 3 | 97.5%, 0 / 3 / 9 | 82.3%, 0 / 2 / 6 |
| Borrower wary of gluts | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 66.8%, 0 / 1 / 4 | 73.5%, 0 / 1 / 4 | 99.8%, 0 / 5 / 15 | 92.0%, 0 / 2 / 9 |
| Trader blind to shocks | 0kt / 40kt / 310kt | 90kt / 857kt / 1616kt | $17.8m / $185.1m / $338.4m | $0.0m / $8.8m / $69.2m | 69.0%, 0 / 1 / 4 | 76.3%, 0 / 1 / 4 | 99.8%, 0 / 5 / 13 | 94.3%, 0 / 2 / 10 |
| Hover then spend | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 93.3%, 0 / 2 / 6 | 95.0%, 0 / 3 / 7 | 100.0%, 6 / 12 / 21 | 100.0%, 1 / 5 / 14 |
| Unlocker holding out | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 70.3%, 0 / 1 / 5 | 72.5%, 0 / 1 / 7 | 99.5%, 0 / 6 / 18 | 92.0%, 0 / 2 / 9 |

| Player | Technologies known | Quarter of the first technology | Regions surveyed | Deposits found | Found deposits mined |
| --- | --- | --- | --- | --- | --- |
| Does nothing | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Popularity | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Sensible | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Chain builder | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Sensible borrower | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Reckless borrower | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Timing trader | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Mine only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Improver | 100.0%, 3 / 5 / 5 | 7 / 7 / 7 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Unlocker | 100.0%, 2 / 2 / 2 | 4 / 4 / 4 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Prospector | 0.0%, 0 / 0 / 0 | none | 2 / 2 / 2 | 75.3%, 0 / 1 / 2 | 70.1%, 269 of 384 |
| No defence | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Loyal army | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Deterrence | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Workers first | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Relief only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Lowest tax | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Says yes | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Squeeze then spend | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Power only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Chain by the quay | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Borrow and build at once | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Borrower wary of gluts | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Trader blind to shocks | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Hover then spend | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Unlocker holding out | 100.0%, 4 / 7 / 7 | 4 / 4 / 4 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |

Spreads are least / middle / most. Won is the win on prosperity: Prosperous held for four quarters running, with the debt burden within the debt test as the hold completes. Still in office counts the games that had neither won nor lost when their terms were up. Vote share counts only the games that reached a vote. Bailed out counts the games in which a missed payment brought a bailout, and bailouts in a game counts them in those games. The win held back by the debt test counts the games in which prosperity was held long enough to win but the debt burden was over the limit, with how many of them were won once it passed and the quarters the win waited. The debt burden is what is owed against a year’s revenue. Grain is in thousands of tonnes (kt) over the game. A shock met is a world price shock that moved its price, or a drought or flood that began in a region, while the game was played: the share of games that met one, then how many each game met. Technologies known is the share of games that came to know at least one, then how many each game knew as it ended; the quarter of the first technology is the quarter of the game in which its research finished, in those games. Regions surveyed counts the surveys finished. Deposits found is the share of games whose surveys found at least one, then how many each game found. A found deposit is mined when its mine is in use as the game ends: the share of all the deposits the games found, and how many of them.

- Does nothing: lost the vote 17 in term 1; famine brought the state down in The Dry East 198, Korr Highlands 117, Arden Vale 36, Salt Coast 32 (in quarter 8 / 8 / 32); the army took power in no game.
- Popularity: lost the vote 7 in term 1; famine brought the state down in The Dry East 197, Korr Highlands 91, Arden Vale 54, Salt Coast 31, South Delta 18, Lowmere Plains 2 (in quarter 8 / 8 / 20); the army took power in no game.
- Sensible: lost the vote 262 in term 1, 82 in term 2, 49 in term 3, 7 in term 4; famine brought the state down in no game; the army took power in no game.
- Chain builder: lost the vote 50 in term 1, 140 in term 2, 6 in term 3; famine brought the state down in no game; the army took power in no game.
- Sensible borrower: lost the vote 142 in term 1, 21 in term 2; famine brought the state down in no game; the army took power in no game.
- Reckless borrower: lost the vote 307 in term 1, 2 in term 2; famine brought the state down in no game; the army took power in 91 (in quarter 17 / 31 / 36).
- Timing trader: lost the vote 34 in term 1, 16 in term 2; famine brought the state down in no game; the army took power in no game.
- Mine only: lost the vote 136 in term 1, 218 in term 2, 42 in term 3, 4 in term 4; famine brought the state down in no game; the army took power in no game.
- Improver: lost the vote 23 in term 1, 68 in term 2, 39 in term 3, 1 in term 4; famine brought the state down in no game; the army took power in no game.
- Unlocker: lost the vote 71 in term 1, 235 in term 2, 80 in term 3, 3 in term 4; famine brought the state down in no game; the army took power in no game.
- Prospector: lost the vote 42 in term 1, 97 in term 2, 109 in term 3, 53 in term 4; famine brought the state down in no game; the army took power in no game.
- No defence: lost the vote in no game; famine brought the state down in no game; the army took power in 400 (in quarter 9 / 11 / 17).
- Loyal army: lost the vote 50 in term 1, 141 in term 2, 7 in term 3; famine brought the state down in no game; the army took power in no game.
- Deterrence: lost the vote 50 in term 1, 157 in term 2, 8 in term 3; famine brought the state down in no game; the army took power in no game.
- Workers first: lost the vote 50 in term 1, 140 in term 2, 6 in term 3; famine brought the state down in no game; the army took power in no game.
- Relief only: lost the vote 91 in term 1, 171 in term 2, 121 in term 3, 13 in term 4; famine brought the state down in Arden Vale 1, Korr Highlands 1 (in quarter 60 / 69 / 78); the army took power in 2 (in quarter 74 / 77 / 79).
- Lowest tax: lost the vote 47 in term 1; famine brought the state down in The Dry East 73, Arden Vale 66, Korr Highlands 34, Salt Coast 25, South Delta 2 (in quarter 8 / 14 / 24); the army took power in 153 (in quarter 14 / 18 / 28).
- Says yes: lost the vote 122 in term 1, 139 in term 2, 123 in term 3, 14 in term 4; famine brought the state down in no game; the army took power in 2 (in quarter 79 / 79 / 79).
- Squeeze then spend: lost the vote 27 in term 1, 40 in term 2, 104 in term 3, 158 in term 4; famine brought the state down in Arden Vale 1, The Dry East 1 (in quarter 80 / 80 / 80); the army took power in 20 (in quarter 75 / 76 / 77).
- Power only: lost the vote 245 in term 1, 101 in term 2, 36 in term 3, 16 in term 4; famine brought the state down in no game; the army took power in no game.
- Chain by the quay: lost the vote 68 in term 1, 139 in term 2, 4 in term 3; famine brought the state down in no game; the army took power in no game.
- Borrow and build at once: lost the vote 397 in term 1; famine brought the state down in no game; the army took power in 3 (in quarter 20 / 20 / 20).
- Borrower wary of gluts: lost the vote 143 in term 1, 25 in term 2; famine brought the state down in no game; the army took power in no game.
- Trader blind to shocks: lost the vote 34 in term 1, 12 in term 2; famine brought the state down in no game; the army took power in no game.
- Hover then spend: lost the vote 19 in term 2, 106 in term 3, 209 in term 4; famine brought the state down in Korr Highlands 1 (in quarter 68 / 68 / 68); the army took power in no game.
- Unlocker holding out: lost the vote 172 in term 1, 154 in term 2, 61 in term 3, 13 in term 4; famine brought the state down in no game; the army took power in no game.

- Does nothing: came to know no technology.
- Popularity: came to know no technology.
- Sensible: came to know no technology.
- Chain builder: came to know no technology.
- Sensible borrower: came to know no technology.
- Reckless borrower: came to know no technology.
- Timing trader: came to know no technology.
- Mine only: came to know no technology.
- Improver: came to know Drought-resistant seed in 100.0% of its games (quarter 7 / 7 / 7), Improved irrigation in 93.5% (quarter 25 / 27 / 55), Cold storage in 100.0% (quarter 10 / 10 / 10), Road engineering in 93.0% (quarter 30 / 32 / 53), Grid efficiency in 100.0% (quarter 15 / 15 / 16).
- Unlocker: came to know Public health in 100.0% of its games (quarter 4 / 4 / 4), Teacher training in 100.0% (quarter 8 / 8 / 8).
- Prospector: came to know no technology.
- No defence: came to know no technology.
- Loyal army: came to know no technology.
- Deterrence: came to know no technology.
- Workers first: came to know no technology.
- Relief only: came to know no technology.
- Lowest tax: came to know no technology.
- Says yes: came to know no technology.
- Squeeze then spend: came to know no technology.
- Power only: came to know no technology.
- Chain by the quay: came to know no technology.
- Borrow and build at once: came to know no technology.
- Borrower wary of gluts: came to know no technology.
- Trader blind to shocks: came to know no technology.
- Hover then spend: came to know no technology.
- Unlocker holding out: came to know Drought-resistant seed in 100.0% of its games (quarter 12 / 12 / 13), Improved irrigation in 100.0% (quarter 16 / 16 / 17), Cold storage in 57.0% (quarter 24 / 24 / 32), Grid efficiency in 57.0% (quarter 29 / 29 / 37), Hydropower in 54.0% (quarter 35 / 36 / 52), Public health in 100.0% (quarter 4 / 4 / 4), Teacher training in 100.0% (quarter 8 / 8 / 8).

### Testland, seeds 1001-1050, up to 4 terms

| Player | Games | Won | Still in office | Lost the vote | Lost to famine | Lost to a coup | Terms served | Quarter of the win | Prosperity at the end |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| Does nothing | 50 | 0.0% | 0.0% | 0.0% | 100.0% | 0.0% | 1 / 1 / 4 | none | 10.7 / 22.9 / 23.1 |
| Popularity | 50 | 0.0% | 0.0% | 8.0% | 92.0% | 0.0% | 1 / 1 / 4 | none | 4.8 / 22.4 / 24.9 |
| Sensible | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 1 / 1 | none | 29.7 / 41.2 / 41.2 |
| Chain builder | 50 | 0.0% | 0.0% | 94.0% | 6.0% | 0.0% | 1 / 2 / 4 | none | 13.0 / 28.8 / 35.9 |
| Sensible borrower | 50 | 0.0% | 0.0% | 94.0% | 6.0% | 0.0% | 1 / 2 / 4 | none | 9.0 / 25.7 / 34.5 |
| Reckless borrower | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 1 / 1 | none | 22.9 / 33.8 / 41.0 |
| Timing trader | 50 | 0.0% | 0.0% | 98.0% | 2.0% | 0.0% | 1 / 1 / 4 | none | 8.6 / 28.6 / 35.9 |
| Mine only | 50 | 0.0% | 0.0% | 90.0% | 8.0% | 2.0% | 1 / 2 / 4 | none | 8.6 / 24.4 / 27.0 |
| Improver | 50 | 0.0% | 0.0% | 98.0% | 2.0% | 0.0% | 1 / 2 / 4 | none | 14.7 / 30.4 / 36.8 |
| Unlocker | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 2 / 3 | none | 20.5 / 26.3 / 27.7 |
| Prospector | 50 | 0.0% | 0.0% | 96.0% | 4.0% | 0.0% | 1 / 1 / 4 | none | 13.0 / 30.3 / 35.9 |
| No defence | 50 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% | 1 / 1 / 1 | none | 25.6 / 36.1 / 36.2 |
| Loyal army | 50 | 0.0% | 0.0% | 94.0% | 6.0% | 0.0% | 1 / 2 / 4 | none | 13.0 / 28.8 / 35.9 |
| Deterrence | 50 | 0.0% | 0.0% | 94.0% | 6.0% | 0.0% | 1 / 2 / 4 | none | 13.0 / 28.8 / 35.9 |
| Workers first | 50 | 0.0% | 0.0% | 88.0% | 6.0% | 6.0% | 1 / 2 / 4 | none | 13.0 / 28.9 / 35.9 |
| Relief only | 50 | 0.0% | 2.0% | 26.0% | 72.0% | 0.0% | 2 / 3 / 4 | none | 8.6 / 12.5 / 24.5 |
| Lowest tax | 50 | 0.0% | 0.0% | 16.0% | 84.0% | 0.0% | 1 / 3 / 4 | none | 4.8 / 9.0 / 23.5 |
| Says yes | 50 | 0.0% | 2.0% | 26.0% | 72.0% | 0.0% | 2 / 3 / 4 | none | 8.6 / 12.5 / 24.5 |
| Squeeze then spend | 50 | 0.0% | 0.0% | 68.0% | 32.0% | 0.0% | 1 / 2 / 4 | none | 6.5 / 23.4 / 27.4 |
| Power only | 50 | 38.0% | 0.0% | 62.0% | 0.0% | 0.0% | 1 / 2 / 3 | 30 / 30 / 32 | 22.3 / 35.2 / 47.6 |
| Chain by the quay | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 2 / 3 | none | 22.3 / 32.5 / 41.2 |
| Borrow and build at once | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 1 / 1 | none | 30.1 / 39.6 / 41.4 |
| Borrower wary of gluts | 50 | 0.0% | 0.0% | 94.0% | 6.0% | 0.0% | 1 / 2 / 4 | none | 9.0 / 25.5 / 29.6 |
| Trader blind to shocks | 50 | 0.0% | 0.0% | 98.0% | 0.0% | 2.0% | 1 / 1 / 4 | none | 18.2 / 29.2 / 35.9 |
| Hover then spend | 50 | 0.0% | 0.0% | 70.0% | 30.0% | 0.0% | 2 / 3 / 4 | none | 10.6 / 24.3 / 25.8 |
| Unlocker holding out | 50 | 0.0% | 0.0% | 100.0% | 0.0% | 0.0% | 1 / 2 / 3 | none | 20.5 / 26.3 / 27.7 |

| Player | First-term coups | Restless quarters | Plotting quarters | Hostile quarters | Games with incidents | Incidents | Tax lost | Crossing quarters closed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Does nothing | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Popularity | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Sensible | 0.0% | 0 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 1 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Chain builder | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Sensible borrower | 0.0% | 0 / 0 / 3 | 0 / 0 / 1 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Reckless borrower | 0.0% | 0 / 0 / 5 | 0 / 0 / 0 | 0 / 0 / 1 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Timing trader | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 3 | 2.0% | 0 / 0 / 1 | $0.0m / $0.0m / $1.0m | 0 / 0 / 1 |
| Mine only | 0.0% | 0 / 0 / 6 | 0 / 0 / 4 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Improver | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 3 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Unlocker | 0.0% | 0 / 0 / 6 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Prospector | 0.0% | 0 / 0 / 5 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| No defence | 100.0% | 4 / 6 / 7 | 4 / 4 / 7 | 0 / 4 / 9 | 14.0% | 0 / 0 / 1 | $0.0m / $0.0m / $4.6m | 0 / 0 / 3 |
| Loyal army | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Deterrence | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Workers first | 0.0% | 0 / 0 / 4 | 0 / 0 / 4 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Relief only | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Lowest tax | 0.0% | 1 / 5 / 17 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Says yes | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Squeeze then spend | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Power only | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 5 | 8.0% | 0 / 0 / 1 | $0.0m / $0.0m / $1.7m | 0 / 0 / 1 |
| Chain by the quay | 0.0% | 0 / 0 / 6 | 0 / 0 / 3 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Borrow and build at once | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 1 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Borrower wary of gluts | 0.0% | 0 / 0 / 4 | 0 / 0 / 2 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Trader blind to shocks | 0.0% | 0 / 0 / 6 | 0 / 0 / 4 | 0 / 0 / 3 | 2.0% | 0 / 0 / 1 | $0.0m / $0.0m / $1.0m | 0 / 0 / 1 |
| Hover then spend | 0.0% | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |
| Unlocker holding out | 0.0% | 0 / 0 / 6 | 0 / 0 / 0 | 0 / 0 / 0 | 0.0% | 0 / 0 / 0 | $0.0m / $0.0m / $0.0m | 0 / 0 / 0 |

| Player | Farmers at end | Workers at end | Business at end | Army at end |
| --- | --- | --- | --- | --- |
| Does nothing | 36.9% / 43.7% / 54.1% | 43.4% / 48.7% / 53.6% | 50.0% / 54.9% / 56.0% | 96.5% / 100.0% / 100.0% |
| Popularity | 10.6% / 20.1% / 28.8% | 33.3% / 43.8% / 56.2% | 43.6% / 57.7% / 80.0% | 90.5% / 97.2% / 100.0% |
| Sensible | 31.5% / 39.7% / 77.2% | 12.7% / 30.2% / 39.7% | 32.9% / 39.5% / 48.7% | 39.8% / 90.5% / 100.0% |
| Chain builder | 38.0% / 71.7% / 79.7% | 7.6% / 21.1% / 50.5% | 29.4% / 40.8% / 53.6% | 26.3% / 93.3% / 100.0% |
| Sensible borrower | 40.3% / 69.1% / 78.8% | 12.6% / 21.6% / 36.9% | 17.8% / 29.7% / 42.5% | 25.0% / 88.8% / 100.0% |
| Reckless borrower | 28.4% / 39.4% / 74.0% | 7.4% / 29.4% / 50.1% | 21.5% / 31.8% / 40.6% | 38.2% / 72.5% / 86.4% |
| Timing trader | 41.0% / 68.9% / 78.6% | 6.5% / 24.1% / 47.8% | 29.7% / 43.3% / 52.0% | 16.3% / 96.1% / 100.0% |
| Mine only | 48.5% / 73.3% / 79.6% | 7.7% / 18.4% / 34.2% | 24.6% / 38.2% / 47.8% | 22.5% / 74.6% / 100.0% |
| Improver | 38.0% / 68.2% / 79.7% | 7.1% / 23.2% / 45.8% | 30.3% / 41.3% / 53.6% | 27.1% / 94.0% / 100.0% |
| Unlocker | 39.4% / 68.8% / 79.6% | 10.0% / 21.3% / 44.1% | 30.7% / 39.2% / 47.7% | 33.0% / 92.8% / 100.0% |
| Prospector | 37.0% / 67.0% / 78.8% | 7.6% / 24.7% / 48.7% | 29.2% / 41.7% / 53.3% | 26.3% / 95.1% / 100.0% |
| No defence | 34.5% / 49.5% / 74.3% | 17.2% / 39.7% / 54.1% | 33.9% / 45.6% / 59.5% | 13.0% / 24.2% / 24.8% |
| Loyal army | 38.0% / 71.7% / 79.7% | 7.6% / 21.1% / 50.5% | 29.4% / 40.8% / 53.6% | 26.3% / 93.3% / 100.0% |
| Deterrence | 38.0% / 71.7% / 79.7% | 7.6% / 21.1% / 50.5% | 29.4% / 40.8% / 53.6% | 26.3% / 93.3% / 100.0% |
| Workers first | 39.1% / 72.6% / 80.0% | 11.3% / 21.3% / 49.4% | 26.2% / 37.3% / 49.0% | 19.6% / 93.2% / 100.0% |
| Relief only | 27.6% / 36.9% / 45.9% | 32.1% / 40.9% / 49.7% | 50.1% / 54.6% / 56.0% | 84.2% / 99.1% / 100.0% |
| Lowest tax | 17.1% / 26.5% / 38.4% | 32.2% / 42.4% / 50.6% | 70.2% / 78.7% / 80.0% | 25.9% / 36.4% / 52.1% |
| Says yes | 27.6% / 36.7% / 45.8% | 27.0% / 40.9% / 49.7% | 50.2% / 54.7% / 56.0% | 76.5% / 99.1% / 100.0% |
| Squeeze then spend | 31.0% / 41.3% / 49.8% | 7.2% / 51.4% / 70.4% | 36.1% / 53.7% / 62.5% | 76.2% / 88.5% / 93.6% |
| Power only | 32.5% / 51.7% / 79.7% | 7.6% / 28.1% / 50.5% | 37.1% / 42.1% / 53.6% | 27.1% / 94.0% / 100.0% |
| Chain by the quay | 38.0% / 68.3% / 79.7% | 7.6% / 21.7% / 50.5% | 35.6% / 41.3% / 56.1% | 27.1% / 92.7% / 100.0% |
| Borrow and build at once | 29.6% / 38.7% / 67.3% | 17.8% / 28.1% / 37.3% | 22.2% / 29.7% / 37.1% | 59.4% / 88.6% / 92.4% |
| Borrower wary of gluts | 40.7% / 69.3% / 78.8% | 10.2% / 21.2% / 36.9% | 17.8% / 29.8% / 42.5% | 25.6% / 85.7% / 100.0% |
| Trader blind to shocks | 41.1% / 67.3% / 78.6% | 7.3% / 23.7% / 48.7% | 29.7% / 42.5% / 52.0% | 21.2% / 97.0% / 100.0% |
| Hover then spend | 49.3% / 59.7% / 67.6% | 22.3% / 27.9% / 34.8% | 30.1% / 38.8% / 45.6% | 80.6% / 98.3% / 100.0% |
| Unlocker holding out | 39.4% / 68.8% / 79.6% | 10.0% / 21.3% / 44.1% | 30.7% / 39.2% / 47.7% | 33.0% / 92.8% / 100.0% |

| Player | Farmers demands | Workers demands | Business demands | Army demands |
| --- | --- | --- | --- | --- |
| Does nothing | 35 / 35 / 0 | 5 / 5 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Popularity | 67 / 67 / 0 | 38 / 38 / 0 | 17 / 17 / 0 | 0 / 0 / 0 |
| Sensible | 53 / 53 / 0 | 65 / 65 / 0 | 75 / 75 / 0 | 0 / 0 / 0 |
| Chain builder | 73 / 73 / 0 | 128 / 128 / 0 | 116 / 116 / 0 | 4 / 4 / 0 |
| Sensible borrower | 77 / 77 / 0 | 121 / 121 / 0 | 125 / 125 / 0 | 0 / 0 / 0 |
| Reckless borrower | 51 / 51 / 0 | 57 / 57 / 0 | 66 / 66 / 0 | 1 / 1 / 0 |
| Timing trader | 44 / 44 / 0 | 108 / 108 / 0 | 102 / 102 / 0 | 5 / 5 / 0 |
| Mine only | 75 / 75 / 0 | 130 / 130 / 0 | 127 / 127 / 0 | 4 / 4 / 0 |
| Improver | 68 / 68 / 0 | 117 / 117 / 0 | 108 / 108 / 0 | 3 / 3 / 0 |
| Unlocker | 73 / 73 / 0 | 110 / 110 / 0 | 118 / 118 / 0 | 1 / 1 / 0 |
| Prospector | 60 / 60 / 0 | 106 / 106 / 0 | 100 / 100 / 0 | 2 / 2 / 0 |
| No defence | 25 / 25 / 0 | 48 / 48 / 0 | 63 / 63 / 0 | 37 / 37 / 0 |
| Loyal army | 73 / 73 / 0 | 128 / 128 / 0 | 116 / 116 / 0 | 4 / 4 / 0 |
| Deterrence | 73 / 73 / 0 | 128 / 128 / 0 | 116 / 116 / 0 | 4 / 4 / 0 |
| Workers first | 64 / 0 / 64 | 119 / 119 / 0 | 113 / 0 / 113 | 4 / 0 / 4 |
| Relief only | 193 / 193 / 0 | 168 / 168 / 0 | 32 / 32 / 0 | 0 / 0 / 0 |
| Lowest tax | 164 / 164 / 0 | 58 / 58 / 0 | 36 / 36 / 0 | 22 / 22 / 0 |
| Says yes | 193 / 193 / 0 | 169 / 169 / 0 | 32 / 32 / 0 | 0 / 0 / 0 |
| Squeeze then spend | 32 / 32 / 0 | 152 / 152 / 0 | 125 / 125 / 0 | 0 / 0 / 0 |
| Power only | 64 / 64 / 0 | 101 / 101 / 0 | 97 / 97 / 0 | 2 / 2 / 0 |
| Chain by the quay | 73 / 73 / 0 | 116 / 116 / 0 | 109 / 109 / 0 | 2 / 2 / 0 |
| Borrow and build at once | 57 / 57 / 0 | 65 / 65 / 0 | 75 / 75 / 0 | 0 / 0 / 0 |
| Borrower wary of gluts | 77 / 77 / 0 | 124 / 124 / 0 | 128 / 128 / 0 | 1 / 1 / 0 |
| Trader blind to shocks | 42 / 42 / 0 | 99 / 99 / 0 | 98 / 98 / 0 | 2 / 2 / 0 |
| Hover then spend | 85 / 85 / 0 | 198 / 198 / 0 | 184 / 184 / 0 | 0 / 0 / 0 |
| Unlocker holding out | 73 / 73 / 0 | 110 / 110 / 0 | 118 / 118 / 0 | 1 / 1 / 0 |

Demand counts are totals put / granted / refused across the batch. A demand still open at the end counts only as put. Hostile quarters count any hostile neighbour once per quarter. Incidents count those lived through, with direct tax lost and the total quarters each crossing was closed. Army stages and hostility are measured at quarter end.

| Player | Highest tier reached | Vote share at the last vote | Treasury at the end | Approval at the end |
| --- | --- | --- | --- | --- |
| Does nothing | Subsistence 100.0% | 51.5% / 58.2% / 64.2% | $0.0m / $0.3m / $0.3m | 37.7% / 55.0% / 58.4% |
| Popularity | Subsistence 100.0% | 42.0% / 51.6% / 56.8% | $0.0m / $2.6m / $13.1m | 36.2% / 47.8% / 56.4% |
| Sensible | Developing 2.0%, Industrialising 98.0% | 18.4% / 36.6% / 48.0% | $0.0m / $0.1m / $0.8m | 19.7% / 35.8% / 48.9% |
| Chain builder | Subsistence 30.0%, Developing 70.0% | 10.0% / 36.0% / 59.2% | $0.0m / $0.3m / $0.9m | 9.2% / 33.8% / 52.4% |
| Sensible borrower | Subsistence 86.0%, Developing 14.0% | 2.5% / 35.0% / 60.0% | $0.0m / $0.4m / $13.0m | 0.3% / 32.0% / 50.8% |
| Reckless borrower | Subsistence 2.0%, Developing 44.0%, Industrialising 54.0% | 15.5% / 27.4% / 42.3% | $0.0m / $0.4m / $35.5m | 16.1% / 27.0% / 41.6% |
| Timing trader | Subsistence 30.0%, Developing 70.0% | 6.3% / 40.8% / 65.6% | $0.0m / $0.3m / $0.9m | 7.5% / 39.8% / 51.9% |
| Mine only | Subsistence 100.0% | 11.0% / 31.9% / 57.5% | $0.0m / $0.3m / $0.5m | 9.5% / 27.3% / 48.4% |
| Improver | Subsistence 30.0%, Developing 70.0% | 10.0% / 38.0% / 61.2% | $0.0m / $0.2m / $0.8m | 13.0% / 36.9% / 52.3% |
| Unlocker | Subsistence 100.0% | 12.5% / 35.0% / 49.2% | $0.0m / $0.4m / $0.7m | 15.3% / 35.3% / 51.3% |
| Prospector | Subsistence 30.0%, Developing 70.0% | 10.0% / 41.4% / 59.2% | $0.0m / $0.2m / $0.8m | 9.1% / 38.5% / 51.5% |
| No defence | Subsistence 16.0%, Developing 84.0% | none | $0.0m / $10.0m / $29.6m | 29.1% / 45.5% / 59.7% |
| Loyal army | Subsistence 30.0%, Developing 70.0% | 10.0% / 36.0% / 59.2% | $0.0m / $0.3m / $0.9m | 9.2% / 33.8% / 52.4% |
| Deterrence | Subsistence 30.0%, Developing 70.0% | 10.0% / 36.0% / 59.2% | $0.0m / $0.3m / $0.9m | 9.2% / 33.8% / 52.4% |
| Workers first | Subsistence 30.0%, Developing 70.0% | 14.9% / 38.9% / 59.2% | $0.0m / $0.3m / $0.8m | 9.2% / 34.4% / 52.2% |
| Relief only | Subsistence 100.0% | 30.0% / 55.2% / 61.6% | $0.0m / $0.3m / $0.5m | 28.9% / 42.5% / 54.2% |
| Lowest tax | Subsistence 100.0% | 43.3% / 57.4% / 63.7% | $0.0m / $0.4m / $0.4m | 32.5% / 47.2% / 54.3% |
| Says yes | Subsistence 100.0% | 30.0% / 55.2% / 61.6% | $0.0m / $0.3m / $0.5m | 28.9% / 42.7% / 54.2% |
| Squeeze then spend | Subsistence 100.0% | 31.5% / 49.1% / 56.2% | $0.0m / $0.6m / $38.6m | 1.8% / 45.7% / 52.4% |
| Power only | Subsistence 30.0%, Developing 30.0%, Prosperous 40.0% | 10.0% / 44.9% / 55.9% | $0.0m / $0.5m / $9.6m | 13.0% / 34.0% / 52.4% |
| Chain by the quay | Subsistence 30.0%, Developing 36.0%, Industrialising 34.0% | 10.0% / 35.1% / 49.8% | $0.0m / $0.3m / $0.8m | 13.0% / 34.9% / 52.4% |
| Borrow and build at once | Industrialising 100.0% | 13.8% / 31.9% / 39.6% | $0.0m / $10.1m / $10.7m | 14.7% / 30.8% / 39.7% |
| Borrower wary of gluts | Subsistence 88.0%, Developing 12.0% | 2.4% / 35.0% / 60.0% | $0.0m / $0.3m / $13.0m | 0.1% / 30.4% / 50.8% |
| Trader blind to shocks | Subsistence 36.0%, Developing 64.0% | 9.1% / 43.2% / 57.1% | $0.0m / $0.2m / $0.9m | 11.0% / 41.0% / 51.9% |
| Hover then spend | Subsistence 100.0% | 18.8% / 47.7% / 65.6% | $0.0m / $0.1m / $7.7m | 20.1% / 40.2% / 51.1% |
| Unlocker holding out | Subsistence 100.0% | 12.5% / 35.0% / 49.2% | $0.0m / $0.4m / $0.7m | 15.3% / 35.3% / 51.3% |

| Player | Borrowed | Bailed out | Bailouts in a game | Win held back by the debt test | Debt burden at the end | Highest debt burden |
| --- | --- | ---: | --- | --- | --- | --- |
| Does nothing | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 8% | 55% / 55% / 55% |
| Popularity | $0.0m / $0.0m / $0.0m | 100.0% | 1 / 1 / 1 | never | 0% / 13% / 44% | 188% / 188% / 188% |
| Sensible | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Chain builder | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Sensible borrower | $0.0m / $20.0m / $50.0m | 24.0% | 1 / 1 / 1 | never | 0% / 66% / 125% | 55% / 80% / 385% |
| Reckless borrower | $80.0m / $130.0m / $170.0m | 48.0% | 1 / 1 / 1 | never | 25% / 59% / 731% | 90% / 441% / 731% |
| Timing trader | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Mine only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Improver | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Unlocker | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Prospector | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| No defence | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Loyal army | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Deterrence | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Workers first | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Relief only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Lowest tax | $0.0m / $0.0m / $0.0m | 100.0% | 1 / 1 / 1 | never | 0% / 0% / 2% | 188% / 188% / 188% |
| Says yes | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Squeeze then spend | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Power only | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Chain by the quay | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Borrow and build at once | $80.0m / $140.0m / $150.0m | 16.0% | 1 / 1 / 1 | never | 31% / 88% / 561% | 72% / 96% / 561% |
| Borrower wary of gluts | $0.0m / $20.0m / $40.0m | 24.0% | 1 / 1 / 1 | never | 0% / 61% / 125% | 55% / 79% / 385% |
| Trader blind to shocks | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Hover then spend | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |
| Unlocker holding out | $0.0m / $0.0m / $0.0m | 0.0% | none | never | 0% / 0% / 0% | 55% / 55% / 55% |

| Player | Grain imported | Grain exported | Trade income | Trade spending | Failed harvests abroad met | Ore gluts met | Droughts met | Floods met |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Does nothing | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 62.0%, 0 / 1 / 5 | 64.0%, 0 / 1 / 5 | 90.0%, 0 / 1 / 2 | 50.0%, 0 / 1 / 3 |
| Popularity | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 60.0%, 0 / 1 / 5 | 64.0%, 0 / 1 / 5 | 86.0%, 0 / 1 / 3 | 50.0%, 0 / 1 / 2 |
| Sensible | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 64.0%, 0 / 1 / 2 | 66.0%, 0 / 1 / 2 | 70.0%, 0 / 1 / 4 | 46.0%, 0 / 0 / 2 |
| Chain builder | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 86.0%, 0 / 1 / 5 | 80.0%, 0 / 2 / 4 | 88.0%, 0 / 2 / 6 | 76.0%, 0 / 1 / 3 |
| Sensible borrower | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 82.0%, 0 / 1 / 5 | 88.0%, 0 / 2 / 6 | 94.0%, 0 / 2 / 5 | 76.0%, 0 / 2 / 3 |
| Reckless borrower | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 64.0%, 0 / 1 / 2 | 66.0%, 0 / 1 / 2 | 70.0%, 0 / 1 / 4 | 46.0%, 0 / 0 / 2 |
| Timing trader | 0kt / 9kt / 56kt | 5kt / 23kt / 66kt | $1.0m / $4.8m / $14.7m | $0.0m / $2.1m / $13.7m | 74.0%, 0 / 1 / 6 | 72.0%, 0 / 1 / 6 | 82.0%, 0 / 1 / 6 | 66.0%, 0 / 1 / 3 |
| Mine only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 88.0%, 0 / 2 / 5 | 90.0%, 0 / 2 / 6 | 94.0%, 0 / 3 / 6 | 82.0%, 0 / 2 / 3 |
| Improver | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 80.0%, 0 / 1 / 6 | 76.0%, 0 / 1 / 6 | 84.0%, 0 / 2 / 6 | 72.0%, 0 / 1 / 3 |
| Unlocker | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 82.0%, 0 / 1 / 4 | 82.0%, 0 / 2 / 4 | 86.0%, 0 / 2 / 4 | 70.0%, 0 / 1 / 3 |
| Prospector | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 82.0%, 0 / 1 / 5 | 74.0%, 0 / 1 / 4 | 84.0%, 0 / 2 / 5 | 64.0%, 0 / 1 / 3 |
| No defence | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 56.0%, 0 / 1 / 2 | 58.0%, 0 / 1 / 2 | 68.0%, 0 / 1 / 3 | 46.0%, 0 / 0 / 2 |
| Loyal army | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 86.0%, 0 / 1 / 5 | 80.0%, 0 / 2 / 4 | 88.0%, 0 / 2 / 6 | 76.0%, 0 / 1 / 3 |
| Deterrence | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 86.0%, 0 / 1 / 5 | 80.0%, 0 / 2 / 4 | 88.0%, 0 / 2 / 6 | 76.0%, 0 / 1 / 3 |
| Workers first | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 86.0%, 0 / 1 / 5 | 80.0%, 0 / 2 / 4 | 88.0%, 0 / 2 / 6 | 74.0%, 0 / 1 / 3 |
| Relief only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 98.0%, 0 / 2 / 5 | 98.0%, 0 / 3 / 6 | 96.0%, 0 / 4 / 7 | 90.0%, 0 / 2 / 5 |
| Lowest tax | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 94.0%, 0 / 2 / 5 | 96.0%, 0 / 2 / 6 | 92.0%, 0 / 3 / 6 | 90.0%, 0 / 2 / 3 |
| Says yes | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 96.0%, 0 / 2 / 5 | 98.0%, 0 / 3 / 6 | 96.0%, 0 / 4 / 7 | 90.0%, 0 / 2 / 5 |
| Squeeze then spend | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 92.0%, 0 / 1 / 5 | 86.0%, 0 / 2 / 5 | 92.0%, 0 / 3 / 7 | 76.0%, 0 / 2 / 4 |
| Power only | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 78.0%, 0 / 1 / 4 | 78.0%, 0 / 1 / 4 | 84.0%, 0 / 1 / 5 | 58.0%, 0 / 1 / 3 |
| Chain by the quay | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 86.0%, 0 / 1 / 5 | 80.0%, 0 / 2 / 4 | 86.0%, 0 / 2 / 5 | 70.0%, 0 / 1 / 3 |
| Borrow and build at once | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 64.0%, 0 / 1 / 2 | 66.0%, 0 / 1 / 2 | 70.0%, 0 / 1 / 4 | 46.0%, 0 / 0 / 2 |
| Borrower wary of gluts | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 82.0%, 0 / 1 / 5 | 88.0%, 0 / 2 / 6 | 94.0%, 0 / 2 / 6 | 80.0%, 0 / 2 / 3 |
| Trader blind to shocks | 0kt / 5kt / 45kt | 5kt / 22kt / 74kt | $1.0m / $4.6m / $17.3m | $0.0m / $1.0m / $9.2m | 74.0%, 0 / 1 / 5 | 72.0%, 0 / 1 / 5 | 76.0%, 0 / 1 / 6 | 64.0%, 0 / 1 / 3 |
| Hover then spend | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 96.0%, 0 / 2 / 6 | 98.0%, 0 / 3 / 6 | 96.0%, 0 / 4 / 7 | 90.0%, 0 / 2 / 4 |
| Unlocker holding out | 0kt / 0kt / 0kt | 0kt / 0kt / 0kt | $0.0m / $0.0m / $0.0m | $0.0m / $0.0m / $0.0m | 82.0%, 0 / 1 / 4 | 82.0%, 0 / 2 / 4 | 86.0%, 0 / 2 / 4 | 70.0%, 0 / 1 / 3 |

| Player | Technologies known | Quarter of the first technology | Regions surveyed | Deposits found | Found deposits mined |
| --- | --- | --- | --- | --- | --- |
| Does nothing | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Popularity | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Sensible | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Chain builder | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Sensible borrower | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Reckless borrower | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Timing trader | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Mine only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Improver | 50.0%, 0 / 1 / 3 | 17 / 17 / 28 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Unlocker | 100.0%, 2 / 4 / 6 | 4 / 4 / 4 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Prospector | 0.0%, 0 / 0 / 0 | none | 1 / 1 / 1 | 54.0%, 0 / 1 / 1 | 0.0%, 0 of 27 |
| No defence | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Loyal army | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Deterrence | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Workers first | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Relief only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Lowest tax | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Says yes | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Squeeze then spend | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Power only | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Chain by the quay | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Borrow and build at once | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Borrower wary of gluts | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Trader blind to shocks | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Hover then spend | 0.0%, 0 / 0 / 0 | none | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |
| Unlocker holding out | 100.0%, 2 / 4 / 6 | 4 / 4 / 4 | 0 / 0 / 0 | 0.0%, 0 / 0 / 0 | none found |

Spreads are least / middle / most. Won is the win on prosperity: Prosperous held for four quarters running, with the debt burden within the debt test as the hold completes. Still in office counts the games that had neither won nor lost when their terms were up. Vote share counts only the games that reached a vote. Bailed out counts the games in which a missed payment brought a bailout, and bailouts in a game counts them in those games. The win held back by the debt test counts the games in which prosperity was held long enough to win but the debt burden was over the limit, with how many of them were won once it passed and the quarters the win waited. The debt burden is what is owed against a year’s revenue. Grain is in thousands of tonnes (kt) over the game. A shock met is a world price shock that moved its price, or a drought or flood that began in a region, while the game was played: the share of games that met one, then how many each game met. Technologies known is the share of games that came to know at least one, then how many each game knew as it ended; the quarter of the first technology is the quarter of the game in which its research finished, in those games. Regions surveyed counts the surveys finished. Deposits found is the share of games whose surveys found at least one, then how many each game found. A found deposit is mined when its mine is in use as the game ends: the share of all the deposits the games found, and how many of them.

- Does nothing: lost the vote in no game; famine brought the state down in Sandreach 42, Northfield 8 (in quarter 8 / 16 / 72); the army took power in no game.
- Popularity: lost the vote 4 in term 1; famine brought the state down in Sandreach 40, Northfield 6 (in quarter 8 / 15 / 70); the army took power in no game.
- Sensible: lost the vote 50 in term 1; famine brought the state down in no game; the army took power in no game.
- Chain builder: lost the vote 20 in term 1, 18 in term 2, 9 in term 3; famine brought the state down in Sandreach 2, Northfield 1 (in quarter 44 / 60 / 68); the army took power in no game.
- Sensible borrower: lost the vote 14 in term 1, 26 in term 2, 7 in term 3; famine brought the state down in Sandreach 3 (in quarter 56 / 59 / 68); the army took power in no game.
- Reckless borrower: lost the vote 50 in term 1; famine brought the state down in no game; the army took power in no game.
- Timing trader: lost the vote 32 in term 1, 10 in term 2, 4 in term 3, 3 in term 4; famine brought the state down in Sandreach 1 (in quarter 68 / 68 / 68); the army took power in no game.
- Mine only: lost the vote 8 in term 1, 26 in term 2, 11 in term 3; famine brought the state down in Sandreach 4 (in quarter 44 / 54 / 68); the army took power in 1 (in quarter 60 / 60 / 60).
- Improver: lost the vote 24 in term 1, 19 in term 2, 5 in term 3, 1 in term 4; famine brought the state down in Sandreach 1 (in quarter 68 / 68 / 68); the army took power in no game.
- Unlocker: lost the vote 21 in term 1, 26 in term 2, 3 in term 3; famine brought the state down in no game; the army took power in no game.
- Prospector: lost the vote 28 in term 1, 17 in term 2, 3 in term 3; famine brought the state down in Northfield 1, Sandreach 1 (in quarter 60 / 64 / 68); the army took power in no game.
- No defence: lost the vote in no game; famine brought the state down in no game; the army took power in 50 (in quarter 13 / 15 / 20).
- Loyal army: lost the vote 20 in term 1, 18 in term 2, 9 in term 3; famine brought the state down in Sandreach 2, Northfield 1 (in quarter 44 / 60 / 68); the army took power in no game.
- Deterrence: lost the vote 20 in term 1, 18 in term 2, 9 in term 3; famine brought the state down in Sandreach 2, Northfield 1 (in quarter 44 / 60 / 68); the army took power in no game.
- Workers first: lost the vote 22 in term 1, 15 in term 2, 7 in term 3; famine brought the state down in Sandreach 2, Northfield 1 (in quarter 44 / 60 / 68); the army took power in 3 (in quarter 39 / 40 / 58).
- Relief only: lost the vote 5 in term 2, 7 in term 3, 1 in term 4; famine brought the state down in Northfield 20, Sandreach 16 (in quarter 28 / 62 / 80); the army took power in no game.
- Lowest tax: lost the vote 4 in term 1, 3 in term 2, 1 in term 3; famine brought the state down in Northfield 21, Sandreach 21 (in quarter 20 / 56 / 80); the army took power in no game.
- Says yes: lost the vote 5 in term 2, 7 in term 3, 1 in term 4; famine brought the state down in Northfield 21, Sandreach 15 (in quarter 25 / 62 / 80); the army took power in no game.
- Squeeze then spend: lost the vote 7 in term 1, 20 in term 2, 7 in term 3; famine brought the state down in Northfield 9, Sandreach 7 (in quarter 28 / 53 / 76); the army took power in no game.
- Power only: lost the vote 20 in term 1, 10 in term 2, 1 in term 3; famine brought the state down in no game; the army took power in no game.
- Chain by the quay: lost the vote 20 in term 1, 26 in term 2, 4 in term 3; famine brought the state down in no game; the army took power in no game.
- Borrow and build at once: lost the vote 50 in term 1; famine brought the state down in no game; the army took power in no game.
- Borrower wary of gluts: lost the vote 12 in term 1, 26 in term 2, 9 in term 3; famine brought the state down in Sandreach 3 (in quarter 56 / 59 / 68); the army took power in no game.
- Trader blind to shocks: lost the vote 35 in term 1, 10 in term 2, 3 in term 3, 1 in term 4; famine brought the state down in no game; the army took power in 1 (in quarter 77 / 77 / 77).
- Hover then spend: lost the vote 7 in term 2, 22 in term 3, 6 in term 4; famine brought the state down in Sandreach 8, Northfield 7 (in quarter 43 / 56 / 76); the army took power in no game.
- Unlocker holding out: lost the vote 21 in term 1, 26 in term 2, 3 in term 3; famine brought the state down in no game; the army took power in no game.

- Does nothing: came to know no technology.
- Popularity: came to know no technology.
- Sensible: came to know no technology.
- Chain builder: came to know no technology.
- Sensible borrower: came to know no technology.
- Reckless borrower: came to know no technology.
- Timing trader: came to know no technology.
- Mine only: came to know no technology.
- Improver: came to know Drought-resistant seed in 50.0% of its games (quarter 17 / 17 / 28), Cold storage in 32.0% (quarter 26 / 30 / 30), Grid efficiency in 28.0% (quarter 31 / 35 / 35).
- Unlocker: came to know Drought-resistant seed in 80.0% of its games (quarter 12 / 12 / 27), Improved irrigation in 52.0% (quarter 17 / 28 / 35), Cold storage in 38.0% (quarter 26 / 31 / 34), Grid efficiency in 28.0% (quarter 31 / 36 / 36), Public health in 100.0% (quarter 4 / 4 / 4), Teacher training in 100.0% (quarter 8 / 8 / 8).
- Prospector: came to know no technology.
- No defence: came to know no technology.
- Loyal army: came to know no technology.
- Deterrence: came to know no technology.
- Workers first: came to know no technology.
- Relief only: came to know no technology.
- Lowest tax: came to know no technology.
- Says yes: came to know no technology.
- Squeeze then spend: came to know no technology.
- Power only: came to know no technology.
- Chain by the quay: came to know no technology.
- Borrow and build at once: came to know no technology.
- Borrower wary of gluts: came to know no technology.
- Trader blind to shocks: came to know no technology.
- Hover then spend: came to know no technology.
- Unlocker holding out: came to know Drought-resistant seed in 80.0% of its games (quarter 12 / 12 / 27), Improved irrigation in 52.0% (quarter 17 / 28 / 35), Cold storage in 38.0% (quarter 26 / 31 / 34), Grid efficiency in 28.0% (quarter 31 / 36 / 36), Public health in 100.0% (quarter 4 / 4 / 4), Teacher training in 100.0% (quarter 8 / 8 / 8).
