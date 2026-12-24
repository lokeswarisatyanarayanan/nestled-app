import { useState } from 'react';

import { useLocalSearchParams, useRouter, type Href } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import {
  LONGEST_PART_NAME,
  LOOKED_AFTER_BY_BOTH,
  tidyPartName,
  withPart,
  withoutPart,
  type MonthPart,
} from '../../domain/monthPlan';
import { paiseFromRupeeTyping, rupeeTypingOf } from '../../domain/rupeeTyping';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { useMonthPlanMutations } from '../../query/useMonthPlanMutations';

const MONTH_ROUTE = '/(tabs)/money/month' as Href;

export function useMonthPartScreen() {
  const router = useRouter();
  const { partId = '' } = useLocalSearchParams<{ partId?: string }>();
  const { familyId, userId, other } = useCurrentSession();
  const { parts } = useMoneyQueries(familyId);
  const { setParts } = useMonthPlanMutations();
  const [changes, setChanges] = useState<Partial<MonthPart>>({});

  const saved = parts.find(candidate => candidate.id === partId) ?? null;
  const part: MonthPart = {
    id: partId,
    name: '',
    amountPaise: 0,
    lookedAfterBy: LOOKED_AFTER_BY_BOTH,
    ...saved,
    ...changes,
  };
  const name = tidyPartName(part.name);
  const hasChanges = Object.keys(changes).length > 0;

  const leave = () => (router.canGoBack() ? router.back() : router.replace(MONTH_ROUTE));

  const save = () => {
    if (name !== '' && hasChanges) setParts(withPart(parts, { ...part, name }));
  };

  const whoChoices = [
    { key: userId, label: 'Me' },
    ...(other ? [{ key: other.userId, label: other.name }] : []),
    { key: LOOKED_AFTER_BY_BOTH, label: 'Both of us' },
  ];

  return {
    title: saved?.name || name || 'New part',
    name: part.name,
    longestName: LONGEST_PART_NAME,
    changeName: (text: string) => setChanges(current => ({ ...current, name: text })),
    amount: rupeeTypingOf(part.amountPaise),
    changeAmount: (text: string) =>
      setChanges(current => ({ ...current, amountPaise: paiseFromRupeeTyping(text) })),
    whoGroups: [
      {
        name: 'Who looks after it',
        items: whoChoices.map(choice => ({
          ...choice,
          selected: choice.key === part.lookedAfterBy,
        })),
      },
    ],
    chooseWho: (key: string) => setChanges(current => ({ ...current, lookedAfterBy: key })),
    canRemove: saved !== null,
    done: () => {
      if (name === '' && saved) setParts(withoutPart(parts, partId));
      save();
      leave();
    },
    remove: () => {
      if (saved) {
        setParts(withoutPart(parts, partId));
        showToast.success({
          title: `${saved.name} removed`,
          onUndo: () => setParts(parts),
          footerButtons: 1,
        });
      }
      leave();
    },
    goBack: () => {
      save();
      leave();
    },
  };
}
