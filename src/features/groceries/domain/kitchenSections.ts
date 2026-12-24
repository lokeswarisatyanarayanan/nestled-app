import type { KitchenItem } from './KitchenItem';
import type { Level } from './Level';

export const LEVEL_WORDS: Record<Level, string> = { plenty: 'Fine', low: 'Low', out: 'Out' };

const NEXT_LEVEL: Record<Level, Level> = { plenty: 'low', low: 'out', out: 'plenty' };
const RUNNING_OUT_ORDER: Record<Level, number> = { out: 0, low: 1, plenty: 2 };

export function nextLevel(level: Level): Level {
  return NEXT_LEVEL[level];
}

export type HeldLevels = Record<string, Level>;

export function levelsById(items: KitchenItem[]): HeldLevels {
  return Object.fromEntries(items.map(item => [item.id, item.level]));
}

export interface KitchenSections {
  runningOut: KitchenItem[];
  fine: KitchenItem[];
}

export function kitchenSections(items: KitchenItem[], held: HeldLevels | null): KitchenSections {
  const placeOf = (item: KitchenItem): Level => held?.[item.id] ?? item.level;
  const runningOut = items
    .map((item, index) => ({ item, index }))
    .filter(entry => placeOf(entry.item) !== 'plenty')
    .sort(
      (first, second) =>
        RUNNING_OUT_ORDER[placeOf(first.item)] - RUNNING_OUT_ORDER[placeOf(second.item)] ||
        first.index - second.index,
    )
    .map(entry => entry.item);

  return { runningOut, fine: items.filter(item => placeOf(item) === 'plenty') };
}

export function levelRowLabel(name: string, level: Level): string {
  return `${name}, ${LEVEL_WORDS[level].toLowerCase()}. Tap to change`;
}
