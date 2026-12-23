import { formatMoney } from '@/library/money/formatMoney';

import type { Balance } from '../../domain/balance';
import type { Settlement } from '../../domain/settlement';

export type OwesBoxAction = 'ask' | 'takeBack' | 'look' | null;

export interface OwesBox {
  title: string;
  number: string | null;
  text: string;
  tone: 'soft' | 'needsYou';
  isSettled: boolean;
  action: OwesBoxAction;
}

interface OwesBoxInput {
  balance: Balance;
  settlement: Settlement | null;
  userId: string;
  otherName: string;
  askerName: string;
  monthName: string;
}

function owesLabel(balance: Balance, otherName: string): string {
  return balance.direction === 'theyOwe' ? `${otherName} owes you` : `You owe ${otherName}`;
}

export function owesBoxFor({
  balance,
  settlement,
  userId,
  otherName,
  askerName,
  monthName,
}: OwesBoxInput): OwesBox {
  if (settlement?.status === 'agreed') {
    const loggedSince =
      balance.direction === 'even'
        ? ''
        : ` ${owesLabel(balance, otherName)} ${formatMoney(balance.amountPaise)} for what was logged since.`;

    return {
      title: monthName,
      number: null,
      text: `You both said yes.${loggedSince}`,
      tone: 'soft',
      isSettled: true,
      action: null,
    };
  }

  if (balance.direction === 'even') {
    return {
      title: 'Nobody owes anything',
      number: null,
      text: '',
      tone: 'soft',
      isSettled: false,
      action: null,
    };
  }

  const iAsked = settlement?.askedById === userId;
  const isAskedOfMe = settlement !== null && !iAsked;
  const askedText = iAsked
    ? `You asked to settle. Waiting for ${otherName} to say yes.`
    : `${askerName} asked to settle this.`;
  const actionBeforeAsking: OwesBoxAction = balance.direction === 'theyOwe' ? 'ask' : null;
  const actionAfterAsking: OwesBoxAction = iAsked ? 'takeBack' : 'look';

  return {
    title: owesLabel(balance, otherName),
    number: formatMoney(balance.amountPaise),
    text: settlement ? askedText : '',
    tone: isAskedOfMe ? 'needsYou' : 'soft',
    isSettled: false,
    action: settlement ? actionAfterAsking : actionBeforeAsking,
  };
}
