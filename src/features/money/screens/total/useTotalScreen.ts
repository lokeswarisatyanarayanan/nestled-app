import { useState } from 'react';

import { useLocalSearchParams, useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import {
  displayTypedAmount,
  paiseFromTyped,
  typeAmountKey,
  type AmountKey,
} from '../../domain/amountTyping';
import { activityDetailFor, activityTextFor, shopTitleFor } from '../../domain/entryWording';
import { halfOf } from '../../domain/split';
import { useSaveEntryMutation } from '../../query/useSaveEntryMutation';

const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;
const SKIPPED_ROUTE = '/skipped' as Href;

export function useTotalScreen() {
  const router = useRouter();
  const { bought } = useLocalSearchParams<{ bought?: string }>();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const saveEntry = useSaveEntryMutation();
  const [typed, setTyped] = useState('');

  const amountPaise = paiseFromTyped(typed);
  const owedPaise = people.other ? halfOf(amountPaise) : 0;
  const paid = `You paid ${formatMoney(amountPaise)}.`;
  const splitText = people.other
    ? `${paid} ${people.otherName} owes you ${formatMoney(owedPaise)}.`
    : paid;

  const logTotal = () => {
    if (amountPaise === 0) {
      showToast.error({ title: 'Type the total first', footerButtons: 2 });
      return;
    }
    const title = shopTitleFor(Number(bought) || 0);
    saveEntry.mutate({
      entryId: createDocumentId(),
      familyId,
      title,
      amountPaise,
      paidById: userId,
      owedPaise,
      activityText: activityTextFor(title),
      activityDetail: activityDetailFor(amountPaise, owedPaise),
    });
    router.dismissTo(MONEY_TAB_ROUTE);
  };

  return {
    displayText: displayTypedAmount(typed),
    splitText: amountPaise > 0 ? splitText : 'It splits 50/50.',
    logLabel: `Log it and tell ${people.otherName}`,
    pressKey: (key: AmountKey) => setTyped(current => typeAmountKey(current, key)),
    logTotal,
    skipMoney: () => router.push(SKIPPED_ROUTE),
    goBack: () => router.back(),
  };
}
