import { useEffect, useRef, useState } from 'react';

import { useLocalSearchParams, useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { monthKeyOf } from '@/library/time/formatTime';

import { countedEntriesOfMonth } from '../../domain/balance';
import { partLineFor, planNoteFor, spentOnPart, whoLooksAfter } from '../../domain/monthPlan';
import { paiseFromRupeeTyping, rupeeTypingOf } from '../../domain/rupeeTyping';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { useMonthPlanMutations } from '../../query/useMonthPlanMutations';

const PICK_ROUTE = '/pick' as Href;
const HOME_ROUTE = '/(tabs)/home' as Href;
const partRoute = (partId: string) => `/month-part?partId=${partId}` as Href;

export function useMonthScreen() {
  const router = useRouter();
  const { setup } = useLocalSearchParams<{ setup?: string }>();
  const { familyId, userId, other } = useCurrentSession();
  const money = useMoneyQueries(familyId);
  const { setBudget } = useMonthPlanMutations();
  const [typedBudgetPaise, setTypedBudgetPaise] = useState<number | null>(null);

  const isSettingUp = setup === '1';
  const budgetPaise = typedBudgetPaise ?? money.budgetPaise;
  const entriesThisMonth = countedEntriesOfMonth(money.entries, monthKeyOf(new Date()));

  const saveBudget = () => {
    if (typedBudgetPaise !== null && typedBudgetPaise !== money.budgetPaise) {
      setBudget(typedBudgetPaise);
    }
  };
  const saveBudgetWhenLeaving = useRef(saveBudget);
  saveBudgetWhenLeaving.current = saveBudget;

  useEffect(() => () => saveBudgetWhenLeaving.current(), []);

  const pickRegulars = () => {
    saveBudget();
    router.push(PICK_ROUTE);
  };

  return {
    isSettingUp,
    budget: rupeeTypingOf(budgetPaise),
    changeBudget: (text: string) => setTypedBudgetPaise(paiseFromRupeeTyping(text)),
    saveBudget,
    rows: money.parts.map(part => {
      const who = whoLooksAfter(part, userId, other);
      return {
        key: part.id,
        title: part.name,
        subtitle: isSettingUp ? who : partLineFor(spentOnPart(entriesThisMonth, part.name), who),
        value: part.amountPaise > 0 ? formatMoney(part.amountPaise) : 'Add',
        onPress: () => router.push(partRoute(part.id)),
      };
    }),
    note: planNoteFor({ budgetPaise, parts: money.parts }),
    addPart: () => router.push(partRoute(createDocumentId())),
    pickRegulars,
    done: () => {
      saveBudget();
      if (router.canGoBack()) router.back();
      else router.replace(HOME_ROUTE);
    },
  };
}
