export type BoughtAt = 'online' | 'shop';

export interface ReceiptThing {
  name: string;
  quantity: string;
  isCounted: boolean;
}

export interface ReadReceipt {
  whereFrom: string;
  amountPaise: number;
  deliveryFeePaise: number;
  things: ReceiptThing[];
}

export interface KnownItems {
  names: string[];
  keptNames: string[];
}

export const MOST_THINGS_ON_A_RECEIPT = 12;
export const SHOP_WITH_NO_NAME = 'Shop';

const PAISE_IN_ONE_RUPEE = 100;
const LARGEST_BILL_PAISE = 1000000 * PAISE_IN_ONE_RUPEE;
const LONGEST_SHOP_NAME = 40;
const AMOUNT = /(₹|rs\.?|inr)?\s*(\d{1,3}(?:,\d{2,3})+|\d{1,7})(\.\d{1,2})?(?![\d%:/-])/gi;
const TOTAL_WORDS = [
  'grand total',
  'amount paid',
  'total paid',
  'you paid',
  'to pay',
  'amount payable',
  'net payable',
  'bill total',
  'order total',
  'total amount',
  'net amount',
  'paid',
  'total',
];
const NOT_THE_TOTAL = ['sub', 'item total', 'items total', 'saving', 'saved', 'discount', 'mrp'];
const NOT_A_SHOP_NAME = [
  'invoice',
  'receipt',
  'order',
  'bill',
  'summary',
  'details',
  'total',
  'payment',
  'thank',
  'delivered',
  'items',
  'gst',
];
const UNITS =
  'packets?|packs?|pcs?|pieces?|kgs?|g|gms?|grams?|l|ltrs?|litres?|ml|dozen|nos?|units?|bottles?|bags?|boxes|box';
const QUANTITY_WITH_UNIT = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${UNITS})\\b`, 'i');
const QUANTITY_TIMES = /(?:\bx\s*(\d+)\b)|(?:\b(\d+)\s*x\b)|(?:\bqty:?\s*(\d+)\b)/i;

interface FoundAmount {
  paise: number;
  hasCurrencyMark: boolean;
}

function amountsIn(line: string): FoundAmount[] {
  return [...line.matchAll(AMOUNT)]
    .map(match => ({
      paise: Math.round(
        Number(`${match[2].replace(/,/g, '')}${match[3] ?? ''}`) * PAISE_IN_ONE_RUPEE,
      ),
      hasCurrencyMark: Boolean(match[1]) || Boolean(match[3]),
    }))
    .filter(amount => amount.paise > 0 && amount.paise <= LARGEST_BILL_PAISE);
}

function lastAmountIn(line: string | undefined): number | null {
  const amounts = amountsIn(line ?? '');
  return amounts.length > 0 ? amounts[amounts.length - 1].paise : null;
}

function isATotalLine(line: string, word: string): boolean {
  const lowered = line.toLocaleLowerCase();
  return lowered.includes(word) && !NOT_THE_TOTAL.some(other => lowered.includes(other));
}

export function totalPaiseIn(lines: string[]): number | null {
  for (const word of TOTAL_WORDS) {
    for (let index = lines.length - 1; index >= 0; index -= 1) {
      if (!isATotalLine(lines[index], word)) continue;
      const onTheLine = lastAmountIn(lines[index]);
      if (onTheLine !== null) return onTheLine;
      const onTheNextLine = amountsIn(lines[index + 1] ?? '');
      if (onTheNextLine.length === 1) return onTheNextLine[0].paise;
    }
  }

  const marked = lines.flatMap(amountsIn).filter(amount => amount.hasCurrencyMark);
  if (marked.length === 0) return null;
  return Math.max(...marked.map(amount => amount.paise));
}

export function deliveryFeePaiseIn(lines: string[]): number {
  const line = lines.find(candidate => {
    const lowered = candidate.toLocaleLowerCase();
    return lowered.includes('delivery') && !lowered.includes('free');
  });
  return lastAmountIn(line) ?? 0;
}

export function shopNameIn(lines: string[]): string {
  const name = lines
    .map(line => line.trim())
    .find(line => {
      const lowered = line.toLocaleLowerCase();
      const letters = line.replace(/[^\p{L}]/gu, '').length;
      const digits = line.replace(/\D/g, '').length;
      return letters >= 3 && digits <= 2 && !NOT_A_SHOP_NAME.some(word => lowered.includes(word));
    });
  return name ? name.slice(0, LONGEST_SHOP_NAME).trim() : SHOP_WITH_NO_NAME;
}

function wordsPattern(name: string): RegExp {
  const escaped = name
    .trim()
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\s+/g, '\\s+');
  const withOrWithoutS = escaped.endsWith('s') ? `${escaped}?` : `${escaped}s?`;
  return new RegExp(`(^|[^\\p{L}])${withOrWithoutS}($|[^\\p{L}])`, 'iu');
}

export function quantityIn(line: string): string {
  const withUnit = QUANTITY_WITH_UNIT.exec(line);
  if (withUnit) return `${withUnit[1]} ${withUnit[2].toLocaleLowerCase()}`;
  const times = QUANTITY_TIMES.exec(line);
  return times ? (times[1] ?? times[2] ?? times[3]) : '';
}

function isSameName(first: string, second: string): boolean {
  return first.trim().toLocaleLowerCase() === second.trim().toLocaleLowerCase();
}

export function thingsIn(lines: string[], known: KnownItems): ReceiptThing[] {
  const names = [...known.keptNames, ...known.names]
    .filter(name => name.trim() !== '')
    .filter((name, index, all) => all.findIndex(other => isSameName(other, name)) === index);

  return names
    .map(name => ({ name, lineIndex: lines.findIndex(line => wordsPattern(name).test(line)) }))
    .filter(found => found.lineIndex !== -1)
    .sort((first, second) => first.lineIndex - second.lineIndex)
    .slice(0, MOST_THINGS_ON_A_RECEIPT)
    .map(({ name, lineIndex }) => ({
      name,
      quantity: quantityIn(lines[lineIndex]),
      isCounted: known.keptNames.some(kept => isSameName(kept, name)),
    }));
}

export function readReceipt(lines: string[], known: KnownItems): ReadReceipt | null {
  const tidyLines = lines.flatMap(line => line.split('\n')).filter(line => line.trim() !== '');
  const amountPaise = totalPaiseIn(tidyLines);
  if (amountPaise === null) return null;

  return {
    whereFrom: shopNameIn(tidyLines),
    amountPaise,
    deliveryFeePaise: deliveryFeePaiseIn(tidyLines),
    things: thingsIn(tidyLines, known),
  };
}

export function withThingToggled(things: ReceiptThing[], name: string): ReceiptThing[] {
  return things.map(thing =>
    thing.name === name ? { ...thing, isCounted: !thing.isCounted } : thing,
  );
}

export function countedNamesOf(things: ReceiptThing[]): string[] {
  return things.filter(thing => thing.isCounted).map(thing => thing.name);
}

export function savedWordsFor(restockedCount: number): string {
  if (restockedCount === 0) return 'Bill saved';
  return `Bill saved, ${restockedCount} ${restockedCount === 1 ? 'thing' : 'things'} restocked`;
}

export function feeToSave(boughtAt: BoughtAt, deliveryFeePaise: number): number {
  return boughtAt === 'online' ? deliveryFeePaise : 0;
}
