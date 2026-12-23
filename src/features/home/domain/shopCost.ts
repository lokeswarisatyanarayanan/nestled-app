const LONGEST_AMOUNT = 8;
const PAISE_IN_RUPEE = 100;

export function tidyCostTyping(text: string): string {
  const [whole = '', ...rest] = text.replace(/[^\d.]/g, '').split('.');
  const typed = rest.length > 0 ? `${whole}.${rest.join('').slice(0, 2)}` : whole;
  return typed.slice(0, LONGEST_AMOUNT);
}

export function costInPaise(typed: string): number {
  const rupees = Number(typed);
  return Number.isFinite(rupees) && rupees > 0 ? Math.round(rupees * PAISE_IN_RUPEE) : 0;
}

export function boughtTitle(count: number): string {
  return count === 1 ? 'thing bought' : 'things bought';
}

export function stayingLine(names: string[]): string {
  if (names.length === 0) return 'That was everything.';
  return `${names.join(', ')} ${names.length === 1 ? 'stays' : 'stay'} on the list.`;
}

export interface ShopFinishSteps {
  amountPaise: number;
  thingsBought: number;
  finishGroceries: () => Promise<unknown>;
  logBill: (bill: { amountPaise: number; thingsBought: number }) => Promise<unknown>;
}

export async function finishShop({
  amountPaise,
  thingsBought,
  finishGroceries,
  logBill,
}: ShopFinishSteps): Promise<void> {
  const writes = [finishGroceries()];
  if (amountPaise > 0) writes.push(logBill({ amountPaise, thingsBought }));
  await Promise.all(writes);
}
