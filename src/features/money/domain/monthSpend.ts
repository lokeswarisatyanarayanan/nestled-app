import { monthKeyOf } from '@/library/time/formatTime';

import { countedEntriesOfMonth } from './balance';
import type { MoneyEntry } from './moneyEntry';

export const MONTHS_SHOWN = 4;

export interface MonthSpend {
  totalPaise: number;
  budgetPaise: number;
  fraction: number;
  isOverBudget: boolean;
}

export function monthsShown(now: Date = new Date()): Date[] {
  return Array.from(
    { length: MONTHS_SHOWN },
    (_, index) => new Date(now.getFullYear(), now.getMonth() - (MONTHS_SHOWN - 1 - index), 1),
  );
}

export function monthSpendFor(
  entries: MoneyEntry[],
  monthDate: Date,
  budgetPaise: number,
): MonthSpend {
  const totalPaise = countedEntriesOfMonth(entries, monthKeyOf(monthDate)).reduce(
    (total, entry) => total + entry.amountPaise,
    0,
  );
  const fraction = budgetPaise > 0 ? Math.min(1, totalPaise / budgetPaise) : totalPaise > 0 ? 1 : 0;

  return {
    totalPaise,
    budgetPaise,
    fraction,
    isOverBudget: totalPaise > budgetPaise,
  };
}
