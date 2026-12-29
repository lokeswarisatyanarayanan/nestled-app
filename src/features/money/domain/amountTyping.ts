import { formatRupeeDigits } from '@/library/money/formatMoney';

export type AmountKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | 'delete';

const MAXIMUM_CHARACTERS = 7;
const PAISE_IN_ONE_RUPEE = 100;

export function typeAmountKey(typed: string, key: AmountKey): string {
  if (key === 'delete') return typed.slice(0, -1);
  if (typed.length >= MAXIMUM_CHARACTERS) return typed;
  if (key === '.' && typed.includes('.')) return typed;
  if (/\.\d\d$/.test(typed)) return typed;
  return `${typed}${key}`;
}

export function paiseFromTyped(typed: string): number {
  const rupees = Number(typed);
  if (!Number.isFinite(rupees)) return 0;
  return Math.round(rupees * PAISE_IN_ONE_RUPEE);
}

export function displayTypedAmount(typed: string): string {
  if (typed === '') return '';
  const [whole, decimals] = typed.split('.');
  const groupedWhole = formatRupeeDigits(Number(whole || 0));
  return `₹${groupedWhole}${decimals === undefined ? '' : `.${decimals}`}`;
}

export function typedFromText(text: string): string {
  const [whole, ...rest] = text.replace(/[^\d.]/g, '').split('.');
  const decimals = rest.join('').slice(0, 2);
  const typed = rest.length > 0 ? `${whole}.${decimals}` : whole;
  return typed.slice(0, MAXIMUM_CHARACTERS + 1);
}
