import { formatMoney } from '@/library/money/formatMoney';

export type OwesDirection = 'even' | 'theyOwe' | 'youOwe';

export interface ShoppingListGlance {
  toGet: number;
  shopperName: string | null;
}

export function shoppingListValue({ toGet, shopperName }: ShoppingListGlance): string {
  if (shopperName) return `${shopperName} is there`;
  return toGet === 0 ? 'Empty' : `${toGet} to get`;
}

export function kitchenValue(runningOut: number): string {
  return runningOut === 0 ? 'All fine' : `${runningOut} running out`;
}

export function moneyValue(
  direction: OwesDirection,
  amountPaise: number,
  otherName: string,
): string {
  if (direction === 'even' || amountPaise === 0) return 'Nobody owes';
  const amount = formatMoney(amountPaise);
  return direction === 'youOwe' ? `You owe ${amount}` : `${otherName} owes ${amount}`;
}

export function addFieldLabel(shopperName: string | null): string {
  return shopperName ? `Add before ${shopperName} pays` : 'Add to the list';
}

export type BoardSection = 'solo' | 'settle' | 'note' | 'list';

export interface BoardLayoutInput {
  isAlone: boolean;
  settleIsWaiting: boolean;
}

export function boardSections({ isAlone, settleIsWaiting }: BoardLayoutInput): BoardSection[] {
  if (isAlone) return ['solo', 'list', 'note'];
  return settleIsWaiting ? ['settle', 'note', 'list'] : ['note', 'list'];
}

export function showsTapeBand(settleIsWaiting: boolean): boolean {
  return !settleIsWaiting;
}

interface GreetingLineInput {
  word: string;
  name: string;
  shopperName: string | null;
}

export function greetingLineFor({ word, name, shopperName }: GreetingLineInput): string {
  return shopperName ? `${shopperName} is at the shop` : `${word}, ${name}.`;
}

interface SettleToAnswerInput {
  askerName: string;
  askerOwes: boolean;
  amount: string;
}

export function settleToAnswerTitle({ askerName, askerOwes, amount }: SettleToAnswerInput): string {
  return askerOwes
    ? `${askerName} says ${amount} is paid`
    : `${askerName} asked to settle ${amount}`;
}
