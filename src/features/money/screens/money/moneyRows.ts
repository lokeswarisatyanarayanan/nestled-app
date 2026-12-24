import { formatDayAndMonth } from '@/library/time/formatTime';

import type { MoneyEntry } from '../../domain/moneyEntry';
import { halfOf } from '../../domain/split';

export interface MoneyRowLine {
  subtitle: string;
  subtitleTone: 'muted' | 'needsYou';
}

export function moneyRowLineFor(
  entry: Pick<MoneyEntry, 'amountPaise' | 'owedPaise' | 'spentAt' | 'question'>,
  whoAsked: string,
): MoneyRowLine {
  if (entry.question) {
    return { subtitle: `${whoAsked} asked: ${entry.question}`, subtitleTone: 'needsYou' };
  }
  const day = formatDayAndMonth(entry.spentAt);
  if (entry.owedPaise === 0) return { subtitle: `${day}, not shared`, subtitleTone: 'muted' };
  if (entry.owedPaise === halfOf(entry.amountPaise)) {
    return { subtitle: day, subtitleTone: 'muted' };
  }
  return { subtitle: `${day}, custom split`, subtitleTone: 'muted' };
}

export function spentLineFor(total: string, budget: string | null): string {
  return budget ? `${total} of ${budget}` : total;
}

export function pastMonthTextFor(
  monthName: string,
  hasBills: boolean,
  isSettled: boolean,
): string | null {
  if (!hasBills) return `Nothing was logged in ${monthName}.`;
  return isSettled ? `${monthName} is settled.` : null;
}
