import { formatMoney } from '@/library/money/formatMoney';

import type { MoneyEntry } from './moneyEntry';
import { halfOf } from './split';

type Amounts = Pick<MoneyEntry, 'amountPaise' | 'owedPaise'>;

export function owedAfterChange(before: Amounts, amountPaise: number): number {
  if (before.owedPaise === 0) return 0;
  if (before.owedPaise === halfOf(before.amountPaise)) return halfOf(amountPaise);
  return Math.min(before.owedPaise, amountPaise);
}

export function splitWordsFor(entry: Amounts, amountPaise: number = entry.amountPaise): string {
  if (entry.owedPaise === 0) return 'All mine';
  if (entry.owedPaise === halfOf(entry.amountPaise)) {
    return `Half each, ${formatMoney(halfOf(amountPaise))}`;
  }
  return 'Custom';
}

export function splitSentenceFor(entry: Amounts): string {
  if (entry.owedPaise === 0) return 'Not shared';
  return entry.owedPaise === halfOf(entry.amountPaise) ? 'Half each' : 'Custom split';
}

interface BillChange {
  title: string;
  amountPaise: number;
}

export function billHasChanged(before: MoneyEntry, after: BillChange): boolean {
  return before.title !== after.title || before.amountPaise !== after.amountPaise;
}
