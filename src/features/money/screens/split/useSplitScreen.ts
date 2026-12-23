import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import type { Choice } from '@/library/design/components/inputs/ChoiceList';
import { haptics } from '@/library/haptics/haptics';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { sounds } from '@/library/sound/sounds';

import { paiseFromTyped } from '../../domain/amountTyping';
import { activityDetailFor, activityTextFor } from '../../domain/entryWording';
import { halfOf, owedPaiseFor, type SplitChoice } from '../../domain/split';
import { monthPlanQueryOptions } from '../../query/monthPlanQueryOptions';
import { useDeleteEntryMutation } from '../../query/useDeleteEntryMutation';
import { useSaveEntryMutation } from '../../query/useSaveEntryMutation';

const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;

export function useSplitScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ title?: string; amountPaise?: string }>();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const saveEntry = useSaveEntryMutation();
  const deleteEntry = useDeleteEntryMutation();
  const [choice, setChoice] = useState<SplitChoice>('half');
  const [anotherAmount, setAnotherAmount] = useState('');
  const [part, setPart] = useState<string | null>(null);
  const parts = useQuery(monthPlanQueryOptions(familyId)).data?.parts ?? [];

  const title = params.title?.trim() || 'Bill';
  const amountPaise = Number(params.amountPaise) || 0;
  const half = formatMoney(halfOf(amountPaise));

  const choices: Choice[] = [
    { key: 'half', title: 'Half each', subtitle: `You ${half}, ${people.otherName} ${half}` },
    { key: 'allMine', title: 'All mine', subtitle: 'Nobody owes anything for it' },
    { key: 'another', title: 'Another amount', subtitle: `Type what ${people.otherName} owes` },
  ];

  const saveBill = () => {
    const entryId = createDocumentId();
    const owedPaise = people.other
      ? owedPaiseFor(amountPaise, choice, paiseFromTyped(anotherAmount))
      : 0;

    saveEntry.mutate({
      entryId,
      familyId,
      title,
      amountPaise,
      paidById: userId,
      owedPaise,
      part,
      activityText: activityTextFor(title),
      activityDetail: activityDetailFor(amountPaise, owedPaise),
    });
    haptics.success();
    sounds.coin();
    router.dismissTo(MONEY_TAB_ROUTE);
    showToast.success({
      title: 'Bill saved',
      onUndo: () => deleteEntry.mutate(entryId),
      footerButtons: 1,
      aboveTabBar: true,
    });
  };

  return {
    subtitle: `${title}, ${formatMoney(amountPaise)}`,
    choices,
    choice,
    chooseSplit: (key: string) => setChoice(key as SplitChoice),
    showsAnotherAmount: choice === 'another',
    anotherAmountLabel: `${people.otherName} owes, in rupees`,
    anotherAmount,
    setAnotherAmount: (text: string) => setAnotherAmount(text.replace(/[^\d.]/g, '')),
    partGroups:
      parts.length > 0
        ? [
            {
              name: 'Part of the month',
              items: parts.map(({ name }) => ({ key: name, label: name, selected: name === part })),
            },
          ]
        : [],
    choosePart: (name: string) => setPart(current => (current === name ? null : name)),
    saveBill,
    goBack: () => router.back(),
  };
}
