import { formatMoney } from '@/library/money/formatMoney';
import { monthKeyOf } from '@/library/time/formatTime';

import { paiseFromTyped } from './amountTyping';
import { countedEntriesOfMonth } from './balance';
import { isShopTitle } from './entryWording';
import type { MoneyEntry } from './moneyEntry';
import { halfOf, owedPaiseFor, type SplitChoice } from './split';

export interface BillDraft {
  title: string;
  typed: string;
  choice: SplitChoice;
  anotherAmount: string;
  part: string | null;
}

export const EMPTY_BILL_DRAFT: BillDraft = {
  title: '',
  typed: '',
  choice: 'half',
  anotherAmount: '',
  part: null,
};

export const MOST_BILLS_TO_REPEAT = 4;
const PAISE_IN_ONE_RUPEE = 100;

export type BillMistake = 'amount' | 'title';

export function billMistakeOf(draft: Pick<BillDraft, 'title' | 'typed'>): BillMistake | null {
  if (paiseFromTyped(draft.typed) === 0) return 'amount';
  if (draft.title.trim() === '') return 'title';
  return null;
}

export function hasTypedABill(draft: Pick<BillDraft, 'title' | 'typed'>): boolean {
  return draft.title.trim() !== '' || draft.typed !== '';
}

export function owedPaiseOfDraft(draft: BillDraft, someoneElseLivesHere: boolean): number {
  if (!someoneElseLivesHere) return 0;
  return owedPaiseFor(
    paiseFromTyped(draft.typed),
    draft.choice,
    paiseFromTyped(draft.anotherAmount),
  );
}

export function splitValueFor(draft: BillDraft, otherName: string): string {
  const amountPaise = paiseFromTyped(draft.typed);
  if (draft.choice === 'allMine') return 'All mine';
  if (draft.choice === 'another') {
    return `${otherName} owes ${formatMoney(owedPaiseOfDraft(draft, true))}`;
  }
  return amountPaise > 0 ? `Half each, ${formatMoney(halfOf(amountPaise))}` : 'Half each';
}

export function halfEachLine(typed: string, otherName: string): string {
  const amountPaise = paiseFromTyped(typed);
  if (amountPaise === 0) return 'The usual';
  const half = formatMoney(halfOf(amountPaise));
  return `You ${half}, ${otherName} ${half}`;
}

export function settledSplitChoice(draft: BillDraft): SplitChoice {
  return draft.choice === 'another' && paiseFromTyped(draft.anotherAmount) === 0
    ? 'half'
    : draft.choice;
}

export function typedFromPaise(amountPaise: number): string {
  const rupees = amountPaise / PAISE_IN_ONE_RUPEE;
  return Number.isInteger(rupees) ? String(rupees) : rupees.toFixed(2);
}

export interface BillToRepeat {
  title: string;
  amountPaise: number;
}

export function billsToRepeat(entries: MoneyEntry[], now: Date = new Date()): BillToRepeat[] {
  const lastMonth = monthKeyOf(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const seen = new Set<string>();

  return countedEntriesOfMonth(entries, lastMonth)
    .filter(entry => !isShopTitle(entry.title))
    .filter(entry => {
      const key = entry.title.toLocaleLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MOST_BILLS_TO_REPEAT)
    .map(entry => ({ title: entry.title, amountPaise: entry.amountPaise }));
}
