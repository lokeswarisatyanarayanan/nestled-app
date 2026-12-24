import { useRef, useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { monthKeyOf, monthNameOf } from '@/library/time/formatTime';

import { moneyRowLineFor, pastMonthTextFor, spentTextFor } from './moneyRows';
import { owesBoxFor } from './owesBox';
import {
  balanceFor,
  countedEntriesOfMonth,
  isAllSquare,
  isMonthSettled,
} from '../../domain/balance';
import { MONTHS_SHOWN, monthSpendFor, monthsShown } from '../../domain/monthSpend';
import { waitingSettlementOf } from '../../domain/settlement';
import { useTakeBackSettleMutation } from '../../query/useAgreeToSettleMutation';
import { useMoneyQueries } from '../../query/useMoneyQueries';

const CURRENT_MONTH_INDEX = MONTHS_SHOWN - 1;
const BILL_ROUTE = '/bill' as Href;
const SETTLE_ROUTE = '/settle' as Href;
const MONTH_ROUTE = '/(tabs)/money/month' as Href;

export function useMoneyScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const takeBack = useTakeBackSettleMutation();
  const [monthIndex, setMonthIndex] = useState(CURRENT_MONTH_INDEX);
  const wasSettledWhenLoaded = useRef<boolean | null>(null);

  const now = new Date();
  const monthDate = monthsShown(now)[monthIndex];
  const monthName = monthNameOf(monthDate);
  const isCurrentMonth = monthIndex === CURRENT_MONTH_INDEX;
  const spend = monthSpendFor(money.entries, monthDate, money.budgetPaise);
  const balance = balanceFor(money.entries, money.settlements, userId);
  const waiting = waitingSettlementOf(money.settlements);
  const entries = countedEntriesOfMonth(money.entries, monthKeyOf(monthDate));
  const isSettled = waiting === null && isAllSquare(money.entries, money.settlements, userId);

  if (!money.isLoading && wasSettledWhenLoaded.current === null) {
    wasSettledWhenLoaded.current = isSettled;
  }

  return {
    isLoading: money.isLoading,
    hasFailed: money.hasFailed,
    tryAgain: money.tryAgain,
    monthName,
    goToMonthBefore: monthIndex > 0 ? () => setMonthIndex(monthIndex - 1) : undefined,
    goToMonthAfter: isCurrentMonth ? undefined : () => setMonthIndex(monthIndex + 1),
    spent: {
      text: spentTextFor(
        formatMoney(spend.totalPaise),
        spend.budgetPaise > 0 ? formatMoney(spend.budgetPaise) : null,
      ),
      fraction: spend.fraction,
      isOverBudget: spend.isOverBudget,
    },
    showsSpent: isCurrentMonth || spend.totalPaise > 0,
    isCurrentMonth,
    pastMonthText: pastMonthTextFor(
      monthName,
      entries.length > 0,
      isMonthSettled(money.entries, money.settlements, monthKeyOf(monthDate)),
    ),
    coinsLand: isSettled && wasSettledWhenLoaded.current === false,
    owesBox: owesBoxFor({
      balance,
      waiting,
      isAllSquare: isSettled,
      userId,
      otherName: people.otherName,
    }),
    rows: entries.map(entry => {
      const payer = people.personOf(entry.paidById);
      return {
        key: entry.id,
        title: entry.title,
        ...moneyRowLineFor(entry),
        value: formatMoney(entry.amountPaise),
        face: payer ? { initial: payer.initial, tone: payer.faceTone } : undefined,
        onPress: isCurrentMonth
          ? () => router.push(`/question?entryId=${entry.id}` as Href)
          : undefined,
      };
    }),
    planTheMonth: () => router.push(MONTH_ROUTE),
    openSettle: () => router.push(SETTLE_ROUTE),
    takeBackSettle: () => {
      if (waiting) takeBack.mutate(waiting.id);
    },
    logBill: () => router.push(BILL_ROUTE),
  };
}
