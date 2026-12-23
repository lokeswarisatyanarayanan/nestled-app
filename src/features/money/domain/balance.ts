import { monthKeyOf } from '@/library/time/formatTime';

import type { MoneyEntry } from './moneyEntry';
import type { Settlement } from './settlement';

export type BalanceDirection = 'theyOwe' | 'youOwe' | 'even';

export interface Balance {
  amountPaise: number;
  direction: BalanceDirection;
}

const EVEN: Balance = { amountPaise: 0, direction: 'even' };

export function entriesOfMonth(entries: MoneyEntry[], month: string): MoneyEntry[] {
  return entries.filter(entry => monthKeyOf(entry.spentAt) === month);
}

export function countedEntriesOfMonth(entries: MoneyEntry[], month: string): MoneyEntry[] {
  return entriesOfMonth(entries, month).filter(entry => !entry.isUndone);
}

function toBalance(owedToUserPaise: number): Balance {
  if (owedToUserPaise === 0) return EVEN;
  return {
    amountPaise: Math.abs(owedToUserPaise),
    direction: owedToUserPaise > 0 ? 'theyOwe' : 'youOwe',
  };
}

function owedToUser(entries: MoneyEntry[], userId: string): number {
  return entries.reduce(
    (sum, entry) => sum + (entry.paidById === userId ? entry.owedPaise : -entry.owedPaise),
    0,
  );
}

export function balanceFor(
  entries: MoneyEntry[],
  settlement: Settlement | null,
  userId: string,
  now: Date = new Date(),
): Balance {
  const month = monthKeyOf(now);
  const counted = countedEntriesOfMonth(entries, month);
  const settlementOfMonth = settlement && settlement.month === month ? settlement : null;

  if (!settlementOfMonth) return toBalance(owedToUser(counted, userId));

  if (settlementOfMonth.status === 'asked') {
    const sign = settlementOfMonth.askedById === userId ? 1 : -1;
    return toBalance(sign * settlementOfMonth.amountPaise);
  }

  const loggedSince = counted.filter(
    entry => entry.spentAt.getTime() > settlementOfMonth.askedAt.getTime(),
  );
  return toBalance(owedToUser(loggedSince, userId));
}

export function canAskToSettle(balance: Balance, settlement: Settlement | null): boolean {
  return balance.direction === 'theyOwe' && settlement === null;
}
