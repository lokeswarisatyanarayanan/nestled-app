import { formatMoney } from '@/library/money/formatMoney';

import type { MoneyEntry } from './moneyEntry';

export const LOOKED_AFTER_BY_BOTH = 'both';
export const GROCERIES_PART_NAME = 'Groceries';
export const LONGEST_PART_NAME = 24;

const STARTER_PART_NAMES = ['Rent', GROCERIES_PART_NAME, 'Help at home', 'Bills', 'Eating out'];

export interface MonthPart {
  id: string;
  name: string;
  amountPaise: number;
  lookedAfterBy: string;
}

export interface MonthPlan {
  budgetPaise: number;
  parts: MonthPart[];
}

export interface PlanNote {
  text: string;
  isError: boolean;
}

export const EMPTY_MONTH_PLAN: MonthPlan = { budgetPaise: 0, parts: starterParts() };

export function starterParts(): MonthPart[] {
  return STARTER_PART_NAMES.map(name => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    amountPaise: 0,
    lookedAfterBy: LOOKED_AFTER_BY_BOTH,
  }));
}

export function plannedPaise(parts: MonthPart[]): number {
  return parts.reduce((total, part) => total + part.amountPaise, 0);
}

export function planNoteFor({ budgetPaise, parts }: MonthPlan): PlanNote | null {
  const planned = plannedPaise(parts);
  if (budgetPaise === 0 || planned === 0) return null;
  const leftPaise = budgetPaise - planned;
  if (leftPaise < 0) {
    return { text: `The parts are ${formatMoney(-leftPaise)} more than the month.`, isError: true };
  }
  return {
    text: leftPaise > 0 ? `${formatMoney(leftPaise)} not planned yet.` : 'Every rupee has a place.',
    isError: false,
  };
}

export function spentOnPart(entries: MoneyEntry[], partName: string): number {
  return entries
    .filter(entry => entry.part === partName && !entry.isUndone)
    .reduce((total, entry) => total + entry.amountPaise, 0);
}

export interface OtherPerson {
  userId: string;
  name: string;
}

export function whoLooksAfter(
  part: Pick<MonthPart, 'lookedAfterBy'>,
  userId: string,
  other: OtherPerson | null,
): string {
  if (part.lookedAfterBy === userId) return 'You look after it';
  if (other && part.lookedAfterBy === other.userId) return `${other.name} looks after it`;
  return 'Both of you';
}

export function partLineFor(spentPaise: number, who: string): string {
  return spentPaise > 0 ? `${formatMoney(spentPaise)} spent. ${who}` : who;
}

export function tidyPartName(text: string): string {
  return text.trim().replace(/\s+/g, ' ').slice(0, LONGEST_PART_NAME);
}

export function withPart(parts: MonthPart[], changed: MonthPart): MonthPart[] {
  return parts.some(part => part.id === changed.id)
    ? parts.map(part => (part.id === changed.id ? changed : part))
    : [...parts, changed];
}

export function withoutPart(parts: MonthPart[], partId: string): MonthPart[] {
  return parts.filter(part => part.id !== partId);
}
