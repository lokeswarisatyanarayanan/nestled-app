import { monthKeyOf } from '@/library/time/formatTime';

import type { Balance } from './balance';

export type SettlementStatus = 'asked' | 'agreed';

export interface Settlement {
  id: string;
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
  owesId: string | null;
  status: SettlementStatus;
  askedAt: Date;
}

export interface NewSettlement {
  settlementId: string;
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
  owesId: string;
}

export function settlementIdFor(familyId: string, uniqueId: string): string {
  return `${familyId}_${uniqueId}`;
}

export function userOwesIn(
  settlement: Pick<Settlement, 'owesId' | 'askedById'>,
  userId: string,
): boolean {
  if (settlement.owesId === null) return settlement.askedById !== userId;
  return settlement.owesId === userId;
}

export function newestSettlementFirst(first: Settlement, second: Settlement): number {
  return second.askedAt.getTime() - first.askedAt.getTime();
}

export function waitingSettlementOf(settlements: Settlement[]): Settlement | null {
  const waiting = settlements.filter(settlement => settlement.status === 'asked');
  return [...waiting].sort(newestSettlementFirst)[0] ?? null;
}

export function lastAgreedSettlementOf(settlements: Settlement[]): Settlement | null {
  const agreed = settlements.filter(settlement => settlement.status === 'agreed');
  return [...agreed].sort(newestSettlementFirst)[0] ?? null;
}

interface SettlementToStartInput {
  settlementId: string;
  familyId: string;
  balance: Balance;
  userId: string;
  otherId: string;
  now?: Date;
}

export function settlementToStart({
  settlementId,
  familyId,
  balance,
  userId,
  otherId,
  now = new Date(),
}: SettlementToStartInput): NewSettlement {
  return {
    settlementId,
    familyId,
    month: monthKeyOf(now),
    amountPaise: balance.amountPaise,
    askedById: userId,
    owesId: balance.direction === 'youOwe' ? userId : otherId,
  };
}
