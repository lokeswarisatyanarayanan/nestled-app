import { formatMoney } from '@/library/money/formatMoney';
import { countThings } from '@/library/text/countThings';

import { halfOf, splitLabelFor } from './split';

export function shopTitleFor(boughtCount: number): string {
  return boughtCount > 0 ? `Shop, ${countThings(boughtCount)}` : 'Shop';
}

export function isShopTitle(title: string): boolean {
  return title.startsWith('Shop');
}

export function activityTextFor(title: string): string {
  return isShopTitle(title) ? 'finished a shop' : `logged ${title.toLocaleLowerCase()}`;
}

export function activityDetailFor(amountPaise: number, owedPaise: number): string {
  const amount = formatMoney(amountPaise);
  if (owedPaise === 0) return `${amount}, not shared.`;
  if (owedPaise === halfOf(amountPaise)) {
    return `${amount}, split 50/50. Each half is ${formatMoney(owedPaise)}.`;
  }
  return `${amount}, ${splitLabelFor({ amountPaise, owedPaise })}. ${formatMoney(owedPaise)} is owed.`;
}
