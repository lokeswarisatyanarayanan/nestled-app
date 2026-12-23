import { useRouter, type Href } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { formatDayAndMonth, monthKeyOf, monthNameOf } from '@/library/time/formatTime';

import { balanceFor, canAskToSettle, countedEntriesOfMonth } from '../../domain/balance';
import {
  useAgreeToSettleMutation,
  useTakeBackSettleMutation,
} from '../../query/useAgreeToSettleMutation';
import { useAskToSettleMutation } from '../../query/useAskToSettleMutation';
import { useMoneyQueries } from '../../query/useMoneyQueries';

export type SettleMode = 'ask' | 'agree' | 'nothing';

const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;

export function useSettleScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const askToSettle = useAskToSettleMutation();
  const agreeToSettle = useAgreeToSettleMutation();
  const takeBack = useTakeBackSettleMutation();

  const now = new Date();
  const month = monthKeyOf(now);
  const monthName = monthNameOf(now);
  const nextMonthName = monthNameOf(new Date(now.getFullYear(), now.getMonth() + 1, 1));
  const balance = balanceFor(money.entries, money.settlement, userId, now);
  const amount = formatMoney(balance.amountPaise);
  const { settlement } = money;
  const askerName = people.nameOf(settlement?.askedById);

  const isAskedOfMe = settlement?.status === 'asked' && settlement.askedById !== userId;
  const askMode: SettleMode = canAskToSettle(balance, settlement) ? 'ask' : 'nothing';
  const mode: SettleMode = isAskedOfMe ? 'agree' : askMode;

  const ask = () => {
    askToSettle.mutate({ familyId, month, amountPaise: balance.amountPaise, askedById: userId });
    router.dismissTo(MONEY_TAB_ROUTE);
    showToast.success({
      title: `${people.otherName} has been asked`,
      onUndo: () => takeBack.mutate({ familyId, month }),
      footerButtons: 1,
      aboveTabBar: true,
    });
  };

  const agree = () => {
    haptics.success();
    agreeToSettle.mutate({ familyId, month });
    router.dismissTo(MONEY_TAB_ROUTE);
  };

  return {
    mode,
    isLoading: money.isLoading,
    goBack: () => router.back(),
    ask: {
      title: `Settle ${monthName}?`,
      boxTitle: `${people.otherName} owes you`,
      amount,
      boxText: `${people.otherName} gets asked first and can question any amount. Once you both agree, ${monthName} closes.`,
      paragraph: `The amount is fixed at ${amount} when you ask. Anything logged later counts toward ${nextMonthName}.`,
      buttonLabel: `Ask ${people.otherName}`,
      onAsk: ask,
    },
    agree: {
      title: `${askerName} wants to settle ${monthName}`,
      boxTitle: `You owe ${askerName}`,
      amount,
      paragraph: `Tap a line if a number looks wrong. ${monthName} stays open until you both agree.`,
      rows: countedEntriesOfMonth(money.entries, month).map(entry => {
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
