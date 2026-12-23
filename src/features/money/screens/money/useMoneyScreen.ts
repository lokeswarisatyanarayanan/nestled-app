import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import type { ChipGroup } from '@/library/design/components/inputs/ChipPicker';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import {
  formatDayAndMonth,
  monthKeyOf,
  monthNameOf,
  shortMonthNameOf,
} from '@/library/time/formatTime';

import { owesBoxFor } from './owesBox';
import { balanceFor, countedEntriesOfMonth } from '../../domain/balance';
import {
  BUDGET_CHOICES_PAISE,
  MONTHS_SHOWN,
  monthSpendFor,
  monthsShown,
} from '../../domain/monthSpend';
import { splitLabelFor } from '../../domain/split';
import { useTakeBackSettleMutation } from '../../query/useAgreeToSettleMutation';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { useSetBudgetMutation } from '../../query/useSetBudgetMutation';

const CURRENT_MONTH_INDEX = MONTHS_SHOWN - 1;
const BILL_ROUTE = '/bill' as Href;
const SETTLE_ROUTE = '/settle' as Href;

export function useMoneyScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const takeBack = useTakeBackSettleMutation();
  const setBudget = useSetBudgetMutation();
  const [monthIndex, setMonthIndex] = useState(CURRENT_MONTH_INDEX);

  const now = new Date();
  const monthDate = monthsShown(now)[monthIndex];
  const monthName = monthNameOf(monthDate);
  const isCurrentMonth = monthIndex === CURRENT_MONTH_INDEX;
  const spend = monthSpendFor(money.entries, monthDate, money.budgetPaise);
  const budget = formatMoney(money.budgetPaise);
  const balance = balanceFor(money.entries, money.settlement, userId, now);
  const entries = isCurrentMonth ? countedEntriesOfMonth(money.entries, monthKeyOf(now)) : [];

  const budgetGroups: ChipGroup[] = [
    {
      name: 'Monthly budget',
      items: BUDGET_CHOICES_PAISE.map(choice => ({
        key: String(choice),
        label: formatMoney(choice),
        selected: choice === money.budgetPaise,
      })),
    },
  ];

  return {
    isLoading: money.isLoading,
    hasFailed: money.hasFailed,
    tryAgain: money.tryAgain,
    monthName: shortMonthNameOf(monthDate),
    goToMonthBefore: monthIndex > 0 ? () => setMonthIndex(monthIndex - 1) : undefined,
    goToMonthAfter: isCurrentMonth ? undefined : () => setMonthIndex(monthIndex + 1),
    spend: {
      total: formatMoney(spend.totalPaise),
      text: spend.isOverBudget
        ? `${formatMoney(spend.differencePaise)} over your ${budget} for ${monthName}`
        : `${formatMoney(spend.differencePaise)} left of ${budget} for ${monthName}`,
      bars: spend.bars,
      accessibilityLabel: `Spending per day in ${monthName}`,
    },
    isCurrentMonth,
    pastMonthText:
      spend.totalPaise > 0 ? `${monthName} is settled.` : `Nothing was logged in ${monthName}.`,
    owesBox: owesBoxFor({
      balance,
      settlement: money.settlement,
      userId,
      otherName: people.otherName,
      askerName: people.nameOf(money.settlement?.askedById),
      monthName,
    }),
    rows: entries.map(entry => {
      const payer = people.personOf(entry.paidById);
      return {
        key: entry.id,
        title: entry.title,
        subtitle: entry.question
          ? `Asked: ${entry.question}`
          : `${formatDayAndMonth(entry.spentAt)}, ${splitLabelFor(entry)}`,
        subtitleTone: entry.question ? ('needsYou' as const) : ('muted' as const),
        value: formatMoney(entry.amountPaise),
        face: payer ? { initial: payer.initial, tone: payer.faceTone } : undefined,
        onPress: () => router.push(`/question?entryId=${entry.id}` as Href),
      };
    }),
    budgetGroups,
    chooseBudget: (key: string) => setBudget.mutate({ familyId, monthlyBudgetPaise: Number(key) }),
    openSettle: () => router.push(SETTLE_ROUTE),
    takeBackSettle: () => takeBack.mutate({ familyId, month: monthKeyOf(now) }),
    logBill: () => router.push(BILL_ROUTE),
  };
}
