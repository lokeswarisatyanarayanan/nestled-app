import { monthKeyOf } from '@/library/time/formatTime';

import type { MoneyEntry } from './moneyEntry';
import {
  lastAgreedSettlementOf,
  userOwesIn,
  waitingSettlementOf,
  type Settlement,
} from './settlement';

export type BalanceDirection = 'theyOwe' | 'youOwe' | 'even';

export interface Balance {
  amountPaise: number;
  direction: BalanceDirection;
}

const EVEN: Balance = { amountPaise: 0, direction: 'even' };

export function countedEntries(entries: MoneyEntry[]): MoneyEntry[] {
  return entries.filter(entry => !entry.isUndone);
}

export function entriesOfMonth(entries: MoneyEntry[], month: string): MoneyEntry[] {
  return entries.filter(entry => monthKeyOf(entry.spentAt) === month);
}

export function countedEntriesOfMonth(entries: MoneyEntry[], month: string): MoneyEntry[] {
  return countedEntries(entriesOfMonth(entries, month));
}

function toBalance(owedToUserPaise: number): Balance {
  if (owedToUserPaise === 0) return EVEN;
  return {
    amountPaise: Math.abs(owedToUserPaise),
    direction: owedToUserPaise > 0 ? 'theyOwe' : 'youOwe',
  };
}

function owedToUserForBills(entries: MoneyEntry[], userId: string): number {
  return countedEntries(entries).reduce(
    (sum, entry) => sum + (entry.paidById === userId ? entry.owedPaise : -entry.owedPaise),
    0,
  );
}

function paidBackToUser(settlements: Settlement[], userId: string): number {
  return settlements
    .filter(settlement => settlement.status === 'agreed')
    .reduce(
      (sum, settlement) =>
        sum + (userOwesIn(settlement, userId) ? -settlement.amountPaise : settlement.amountPaise),
      0,
    );
}

export function balanceFor(
  entries: MoneyEntry[],
  settlements: Settlement[],
  userId: string,
): Balance {
  return toBalance(owedToUserForBills(entries, userId) - paidBackToUser(settlements, userId));
}

export function askedBalanceFor(settlement: Settlement, userId: string): Balance {
  if (settlement.amountPaise === 0) return EVEN;
  return {
    amountPaise: settlement.amountPaise,
    direction: userOwesIn(settlement, userId) ? 'youOwe' : 'theyOwe',
  };
}

export function canStartSettling(balance: Balance, settlements: Settlement[]): boolean {
  return balance.direction !== 'even' && waitingSettlementOf(settlements) === null;
}

export function entriesSinceLastSettled(
  entries: MoneyEntry[],
  settlements: Settlement[],
): MoneyEntry[] {
  const lastAgreed = lastAgreedSettlementOf(settlements);
  const counted = countedEntries(entries);
  if (!lastAgreed) return counted;
  return counted.filter(entry => entry.spentAt.getTime() > lastAgreed.askedAt.getTime());
}

export function isMonthSettled(
  entries: MoneyEntry[],
  settlements: Settlement[],
  month: string,
): boolean {
  const lastAgreed = lastAgreedSettlementOf(settlements);
  const ofMonth = countedEntriesOfMonth(entries, month);
  if (!lastAgreed || ofMonth.length === 0) return false;
  return ofMonth.every(entry => entry.spentAt.getTime() <= lastAgreed.askedAt.getTime());
}

export function isAllSquare(
  entries: MoneyEntry[],
  settlements: Settlement[],
  userId: string,
): boolean {
  if (lastAgreedSettlementOf(settlements) === null) return false;
  if (balanceFor(entries, settlements, userId).direction !== 'even') return false;
  return entriesSinceLastSettled(entries, settlements).every(entry => entry.owedPaise === 0);
}
