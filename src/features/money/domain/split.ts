import type { MoneyEntry } from './moneyEntry';

export type SplitChoice = 'half' | 'allMine' | 'another';

export function halfOf(amountPaise: number): number {
  return Math.floor(amountPaise / 2);
}

export function halfOwedPaise(amountPaise: number): number {
  return halfOf(Math.max(0, amountPaise));
}

export function owedPaiseFor(
  amountPaise: number,
  choice: SplitChoice,
  anotherAmountPaise = 0,
): number {
  if (choice === 'half') return halfOf(amountPaise);
  if (choice === 'allMine') return 0;
  return Math.min(Math.max(0, Math.round(anotherAmountPaise)), amountPaise);
}

export function splitLabelFor(entry: Pick<MoneyEntry, 'amountPaise' | 'owedPaise'>): string {
  if (entry.owedPaise === 0) return 'not shared';
  if (entry.owedPaise === halfOf(entry.amountPaise)) return 'split 50/50';
  return 'custom split';
}
