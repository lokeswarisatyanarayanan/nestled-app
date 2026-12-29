import { useRef, useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { useCountTo } from '@/library/design/motion/useCountTo';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { formatDayAndMonth, monthKeyOf, monthNameOf } from '@/library/time/formatTime';

import { moneyRowLineFor, pastMonthTextFor, spentLineFor } from './moneyRows';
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
import { useSavedBillStore } from '../../state/savedBillStore';

const CURRENT_MONTH_INDEX = MONTHS_SHOWN - 1;
const ADD_BILL_ROUTE = '/add-bill' as Href;
const SETTLE_ROUTE = '/settle' as Href;
const MONTH_ROUTE = '/(tabs)/money/month' as Href;

export function useMoneyScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const takeBack = useTakeBackSettleMutation();
  const savedBill = useSavedBillStore();
  const [monthIndex, setMonthIndex] = useState(CURRENT_MONTH_INDEX);
  const wasSettledWhenLoaded = useRef<boolean | null>(null);

  const now = new Date();
  const monthDate = monthsShown(now)[monthIndex];
  const monthName = monthNameOf(monthDate);
  const isCurrentMonth = monthIndex === CURRENT_MONTH_INDEX;
  const spend = monthSpendFor(money.entries, monthDate, money.budgetPaise);
  const balance = balanceFor(money.entries, money.settlements, userId);
  const countedPaise = useCountTo(balance.amountPaise);
  const waiting = waitingSettlementOf(money.settlements);
  const entries = countedEntriesOfMonth(money.entries, monthKeyOf(monthDate));
  const isSettled = waiting === null && isAllSquare(money.entries, money.settlements, userId);
  const owesBox = owesBoxFor({
    balance,
    waiting,
    isAllSquare: isSettled,
    userId,
    otherName: people.otherName,
  });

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
    isCurrentMonth,
    spent: {
      title: 'Spent',
      subtitle: spentLineFor(
        formatMoney(spend.totalPaise),
        spend.budgetPaise > 0 ? formatMoney(spend.budgetPaise) : null,
      ),
      fraction: spend.budgetPaise > 0 ? spend.fraction : null,
      isOver: spend.isOverBudget,
      onPress: isCurrentMonth ? () => router.push(MONTH_ROUTE) : undefined,
    },
    showsSpent: isCurrentMonth || spend.totalPaise > 0,
    pastMonthText: pastMonthTextFor(
      monthName,
      entries.length > 0,
      isMonthSettled(money.entries, money.settlements, monthKeyOf(monthDate)),
    ),
    coinsLand: isSettled && wasSettledWhenLoaded.current === false,
    coinDropKey: savedBill.timesSaved,
    owesBox: { ...owesBox, number: owesBox.number === null ? null : formatMoney(countedPaise) },
    rows: entries.map(entry => {
      const payer = people.personOf(entry.paidById);
      const line = moneyRowLineFor(
        isCurrentMonth ? entry : { ...entry, question: null },
        people.isMe(entry.paidById) ? people.otherName : 'You',
      );
      return {
        key: entry.id,
        title: entry.title,
        subtitle: isCurrentMonth ? line.subtitle : formatDayAndMonth(entry.spentAt),
        subtitleTone: line.subtitleTone,
        value: formatMoney(entry.amountPaise),
        face: payer ? { initial: payer.initial, tone: payer.faceTone } : undefined,
        glowKey: isCurrentMonth && savedBill.entryId === entry.id ? savedBill.timesSaved : null,
        onPress: isCurrentMonth
          ? () => router.push(`/question?entryId=${entry.id}` as Href)
          : undefined,
      };
    }),
    openSettle: () => router.push(SETTLE_ROUTE),
    takeBackSettle: () => {
      if (waiting) takeBack.mutate(waiting.id);
    },
    addBill: () => router.push(ADD_BILL_ROUTE),
  };
}
