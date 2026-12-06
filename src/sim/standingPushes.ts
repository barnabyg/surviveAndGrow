import { stepTowards, sum } from './arithmetic';
import type { Contribution } from './types';
import type { Faction } from './vocabulary';

export type StandingPush = Contribution & { readonly faction: Faction };

/** Old answers fade before this quarter's answer lands. Keep each cause by name. */
export function movePushes(
  before: readonly Contribution[] = [],
  incoming: readonly StandingPush[],
  faction: Faction,
  pace: number,
) {
  const held = new Map<string, number>();
  const changes = new Map<string, number>();
  for (const { label, amount } of before) {
    const drift = stepTowards(amount, 0, pace);
    held.set(label, amount + drift);
    changes.set(label, drift);
  }
  for (const push of incoming) {
    if (push.faction !== faction) continue;
    held.set(push.label, (held.get(push.label) ?? 0) + push.amount);
    changes.set(push.label, (changes.get(push.label) ?? 0) + push.amount);
  }
  const lines = (values: Map<string, number>) =>
    Array.from(values, ([label, amount]) => ({ label, amount })).filter(
      (line) => line.amount !== 0,
    );
  return {
    pushes: lines(held),
    changes: lines(changes),
    total: sum([...held.values()]),
    change: sum([...changes.values()]),
  };
}
