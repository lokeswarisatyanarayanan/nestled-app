import { useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { formatDayAndMonth } from '@/library/time/formatTime';

import { agreeWordingFor, startWordingFor } from './settleWording';
import { balanceFor, canStartSettling, entriesSinceLastSettled } from '../../domain/balance';
import {
  settlementIdFor,
  settlementToStart,
  userOwesIn,
  waitingSettlementOf,
} from '../../domain/settlement';
import {
  useAgreeToSettleMutation,
  useTakeBackSettleMutation,
} from '../../query/useAgreeToSettleMutation';
import { useAskToSettleMutation } from '../../query/useAskToSettleMutation';
import { useMoneyQueries } from '../../query/useMoneyQueries';

export type SettleMode = 'start' | 'agree' | 'nothing';

const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;

export function useSettleScreen() {
  const router = useRouter();
  const { familyId, userId, other } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const startSettling = useAskToSettleMutation();
  const agreeToSettle = useAgreeToSettleMutation();
  const takeBack = useTakeBackSettleMutation();

  const balance = balanceFor(money.entries, money.settlements, userId);
  const waiting = waitingSettlementOf(money.settlements);
  const isForMeToAnswer = waiting !== null && waiting.askedById !== userId;
  const canStart = other !== null && canStartSettling(balance, money.settlements);
  const startMode: SettleMode = canStart ? 'start' : 'nothing';
  const mode: SettleMode = isForMeToAnswer ? 'agree' : startMode;

  const start = () => {
    if (!other) return;
    const settlement = settlementToStart({
      settlementId: settlementIdFor(familyId, createDocumentId()),
      familyId,
      balance,
      userId,
      otherId: other.userId,
    });
    startSettling.mutate(settlement);
    router.dismissTo(MONEY_TAB_ROUTE);
    showToast.success({
      title: `${people.otherName} will see it on Home`,
      onUndo: () => takeBack.mutate(settlement.settlementId),
      footerButtons: 1,
      aboveTabBar: true,
    });
  };

  const agree = () => {
    if (waiting) agreeToSettle.mutate(waiting.id);
    router.dismissTo(MONEY_TAB_ROUTE);
  };

  return {
    mode,
    isLoading: money.isLoading,
    goBack: () => router.back(),
    start: {
      ...startWordingFor(balance.direction === 'youOwe', people.otherName),
      amount: formatMoney(balance.amountPaise),
      youOwe: balance.direction === 'youOwe',
      onStart: start,
    },
    agree: {
      ...agreeWordingFor(waiting ? userOwesIn(waiting, userId) : false, people.otherName),
      amount: formatMoney(waiting?.amountPaise ?? 0),
      youOwe: waiting ? userOwesIn(waiting, userId) : false,
      rows: entriesSinceLastSettled(money.entries, money.settlements).map(entry => {
        const payer = people.personOf(entry.paidById);
        return {
          key: entry.id,
          title: entry.title,
          subtitle: `${people.youOrNameOf(entry.paidById)} paid, ${formatDayAndMonth(entry.spentAt)}`,
          value: formatMoney(entry.amountPaise),
          face: payer ? { initial: payer.initial, tone: payer.faceTone } : undefined,
          onPress: () => router.push(`/question?entryId=${entry.id}` as Href),
        };
      }),
      onAgree: agree,
    },
  };
}
