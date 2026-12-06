import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import tavaraFile from '../../src/countries/tavara.json';
import {
  advanceQuarter,
  createGame,
  factionsStatus,
  loadCountry,
  pendingDilemma,
  SAVE_FORMAT_VERSION,
  saveGame,
  type Decisions,
  type TurnReport,
} from '../../src/sim';

/**
 * Writes the kept save for the current save format: `npm run save:fixture`. It is not part
 * of the test suite. Run it once when a release raises the save format version, commit the
 * file it writes, and add a test that the new file loads. It will not write over a file that
 * is already there, because a kept save is a record of what a release really wrote.
 */
it(`writes the kept save for save format ${SAVE_FORMAT_VERSION}`, () => {
  const file = path.join(import.meta.dirname, `format-${SAVE_FORMAT_VERSION}.json`);
  expect(existsSync(file), `${file} is already kept and must never be written again`).toBe(false);

  // Format 18 keeps the answer to the army housing demand in both standings.
  const country = loadCountry({
    ...tavaraFile,
    regions: tavaraFile.regions.map((region) => ({ ...region, eventLikelihood: { drought: 0 } })),
    dilemmaLikelihood: { armyDemand: 1 },
  });
  const budget = {
    taxRatePercent: country.start.budget.taxRatePercent,
    spending: {
      ...country.start.budget.spending,
      defence: 0,
    },
  };
  let game = createGame(country, 2026);
  let report: TurnReport | null = null;
  for (let quarter = 0; quarter < 3; quarter += 1) {
    const dilemmaChoice = pendingDilemma(game)?.options.at(0)?.id ?? null;
    const decisions: Decisions = { budget, dilemmaChoice };
    const result = advanceQuarter(game, decisions);
    game = result.state;
    report = result.report;
    if (game.outcome.status !== 'playing')
      throw new Error(`The game ended: ${game.outcome.headline}`);
  }
  expect(game.date).toEqual({ year: 1, quarter: 4 });
  expect(factionsStatus(game).standings.find((s) => s.faction === 'army')?.causes).toContainEqual({
    label: 'Army housing',
    amount: 100,
  });
  writeFileSync(file, `${JSON.stringify(saveGame(game, report), null, 2)}\n`);
});
