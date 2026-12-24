import React from 'react';

import { useRouter } from 'expo-router';

import { Sheet } from '@/library/design/components/foundation/Sheet';
import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useMoneyQueries } from '../../query/useMoneyQueries';
import { changeBillDraft, useBillDraftStore } from '../../state/billDraftStore';

const NONE_KEY = '';

export function BillPartScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const { parts } = useMoneyQueries(familyId);
  const part = useBillDraftStore(draft => draft.part);
  const choices = [
    ...parts.map(({ name }) => ({ key: name, title: name, subtitle: '' })),
    { key: NONE_KEY, title: 'None of these', subtitle: '' },
  ];

  return (
    <Sheet title="Part of the month" leaveWord="Back" onLeave={() => router.back()} fillsThePage>
      <ChoiceList
        label="Part of the month"
        choices={choices}
        selectedKey={part ?? NONE_KEY}
        onSelect={key => {
          changeBillDraft({ part: key === NONE_KEY ? null : key });
          router.back();
        }}
      />
    </Sheet>
  );
}
