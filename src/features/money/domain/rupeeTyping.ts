import { formatMoney } from '@/library/money/formatMoney';

const PAISE_IN_ONE_RUPEE = 100;
const MOST_RUPEE_DIGITS = 8;

export function paiseFromRupeeTyping(text: string): number {
  const digits = text.replace(/\D/g, '').slice(0, MOST_RUPEE_DIGITS);
  return digits === '' ? 0 : Number(digits) * PAISE_IN_ONE_RUPEE;
}

export function rupeeTypingOf(amountPaise: number): string {
  return amountPaise > 0 ? formatMoney(amountPaise) : '';
}
