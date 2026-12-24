import { formatMoney } from '@/library/money/formatMoney';

import type { Balance } from '../../domain/balance';
import { userOwesIn, type Settlement } from '../../domain/settlement';

export type OwesBoxAction = 'ask' | 'paid' | 'takeBack' | 'look' | null;

export interface OwesBox {
  title: string;
  number: string | null;
  text: string;
  youOwe: boolean;
  isSettled: boolean;
  action: OwesBoxAction;
}

interface OwesBoxInput {
  balance: Balance;
  waiting: Settlement | null;
  isAllSquare: boolean;
  userId: string;
  otherName: string;
}

function owesLabel(balance: Balance, otherName: string): string {
  if (balance.direction === 'even') return 'Nobody owes anything';
  return balance.direction === 'theyOwe' ? `${otherName} owes you` : `You owe ${otherName}`;
}

interface WaitingTextInput {
  waiting: Settlement;
  balance: Balance;
  userId: string;
  otherName: string;
}

export function waitingTextFor({ waiting, balance, userId, otherName }: WaitingTextInput): string {
  const iStarted = waiting.askedById === userId;
  const starterOwes = userOwesIn(waiting, waiting.askedById);
  const isSameAmount = waiting.amountPaise === balance.amountPaise;
  const amount = formatMoney(waiting.amountPaise);

  if (iStarted && starterOwes) {
    return `You said ${isSameAmount ? 'this' : amount} is paid. Waiting for ${otherName}.`;
  }
  if (iStarted) {
    return `You asked to settle${isSameAmount ? '' : ` ${amount}`}. Waiting for ${otherName}.`;
  }
  if (starterOwes) return `${otherName} says ${isSameAmount ? 'this' : amount} is paid.`;
  return `${otherName} asked to settle ${isSameAmount ? 'this' : amount}.`;
}

export function owesBoxFor({
  balance,
  waiting,
  isAllSquare,
  userId,
  otherName,
}: OwesBoxInput): OwesBox {
  const number = balance.direction === 'even' ? null : formatMoney(balance.amountPaise);
  const youOwe = balance.direction === 'youOwe';

  if (waiting) {
    return {
      title: owesLabel(balance, otherName),
      number,
      text: waitingTextFor({ waiting, balance, userId, otherName }),
      youOwe,
      isSettled: false,
      action: waiting.askedById === userId ? 'takeBack' : 'look',
    };
  }

  if (isAllSquare) {
    return {
      title: 'All square',
      number: null,
      text: 'You both said yes.',
      youOwe: false,
      isSettled: true,
      action: null,
    };
  }

  const startAction: OwesBoxAction = youOwe ? 'paid' : 'ask';

  return {
    title: owesLabel(balance, otherName),
    number,
    text: '',
    youOwe,
    isSettled: false,
    action: balance.direction === 'even' ? null : startAction,
  };
}
