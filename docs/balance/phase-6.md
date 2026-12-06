# Phase 6 balance

The owner approved five targets on [the players and reporting ticket](https://github.com/barnabyg/surviveAndGrow/issues/127#issuecomment-7465062753).
They were recorded on [the tuning ticket](https://github.com/barnabyg/surviveAndGrow/issues/128)
before tuning began. The comparison is with the [Phase 5 record](phase-5.md).
A percentage-point difference compares the shares of games directly.

## What the players test

The four new players build the same chain of sites. No defence spends nothing on
Defence. Loyal army buys the least whole budget step that would settle the army
at loyal, given current unrest. Deterrence also budgets to keep neighbours short
of hostile one prosperity tier ahead. Spending takes time to change deterrence,
so an incident is still possible. Workers first keeps starting Defence, grants
workers' demands and refuses the other factions. Each player plans tax, relief
and building with that policy in force.

The first three comparisons isolate the cost of funding the army and deterring
neighbours. The last measures one way of taking sides. It cannot show that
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

## Reproducing the runs

Run these commands from the repository root in PowerShell 7 with dependencies
installed and the machine-wide lock script available. The recorded runs ran in
the background, one at a time, on half the processors. The wrapper stops the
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
```
