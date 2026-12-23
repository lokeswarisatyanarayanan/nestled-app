import { daysInMonthOf, monthKeyOf } from '@/library/time/formatTime';

import { countedEntriesOfMonth } from './balance';
import type { MoneyEntry } from './moneyEntry';

export const MONTHS_SHOWN = 4;
export const BUDGET_CHOICES_PAISE = [500000, 800000, 1000000, 1500000];

const SMALLEST_BAR_FRACTION = 0.14;

export interface SpendBar {
  day: number;
  heightFraction: number | null;
  isOverPace: boolean;
}

export interface MonthSpend {
  totalPaise: number;
  differencePaise: number;
  isOverBudget: boolean;
  bars: SpendBar[];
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
  const counted = countedEntriesOfMonth(entries, monthKeyOf(monthDate));
  const days = daysInMonthOf(monthDate);
  const spentOnDay = Array.from({ length: days }, () => 0);
  counted.forEach(entry => {
    spentOnDay[entry.spentAt.getDate() - 1] += entry.amountPaise;
  });

  const largestDay = Math.max(1, ...spentOnDay);
  let runningTotal = 0;
  const bars = spentOnDay.map<SpendBar>((spent, index) => {
    runningTotal += spent;
    return {
      day: index + 1,
      heightFraction: spent > 0 ? Math.max(SMALLEST_BAR_FRACTION, spent / largestDay) : null,
      isOverPace: spent > 0 && runningTotal > (budgetPaise * (index + 1)) / days,
    };
  });

  return {
    totalPaise: runningTotal,
    differencePaise: Math.abs(budgetPaise - runningTotal),
    isOverBudget: runningTotal > budgetPaise,
    bars,
  };
}
