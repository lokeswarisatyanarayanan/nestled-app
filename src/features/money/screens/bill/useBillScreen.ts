import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { sounds } from '@/library/sound/sounds';

import {
  displayTypedAmount,
  paiseFromTyped,
  typeAmountKey,
  type AmountKey,
} from '../../domain/amountTyping';
import {
  billMistakeOf,
  hasTypedABill,
  owedPaiseOfDraft,
  splitValueFor,
  type BillMistake,
} from '../../domain/billDraft';
import { activityDetailFor, activityTextFor } from '../../domain/entryWording';
import { useSetEntryUndoneMutation } from '../../query/useChangeEntryMutations';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { useSaveEntryMutation } from '../../query/useSaveEntryMutation';
import { changeBillDraft, useBillDraftStore } from '../../state/billDraftStore';
import { markBillSaved } from '../../state/savedBillStore';

const TITLE_MISSING = 'Say what it is for';
const AMOUNT_MISSING = 'Type the amount first';
const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;
const SPLIT_ROUTE = '/split' as Href;
const BILL_PART_ROUTE = '/bill-part' as Href;

export function useBillScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const draft = useBillDraftStore();
  const money = useMoneyQueries(familyId);
  const saveEntry = useSaveEntryMutation();
  const setUndone = useSetEntryUndoneMutation();
  const [mistake, setMistake] = useState<BillMistake | null>(null);

  const save = () => {
    const found = billMistakeOf(draft);
    if (found) {
      haptics.error();
      setMistake(found);
      return;
    }
    const entryId = createDocumentId();
    const title = draft.title.trim();
    const amountPaise = paiseFromTyped(draft.typed);
    const owedPaise = owedPaiseOfDraft(draft, people.other !== null);

    saveEntry.mutate({
      entryId,
      familyId,
      title,
      amountPaise,
      paidById: userId,
      owedPaise,
      part: draft.part,
      activityText: activityTextFor(title),
      activityDetail: activityDetailFor(amountPaise, owedPaise),
    });
    markBillSaved(entryId);
    haptics.success();
    sounds.coin();
    router.dismissTo(MONEY_TAB_ROUTE);
    showToast.success({
      title: 'Bill saved',
      onUndo: () => setUndone.mutate({ entryId, isUndone: true }),
      footerButtons: 1,
      aboveTabBar: true,
    });
  };

  return {
    title: draft.title,
    setTitle: (title: string) => {
      changeBillDraft({ title });
      if (mistake === 'title') setMistake(null);
    },
    titleError: mistake === 'title' ? TITLE_MISSING : null,
    amountError: mistake === 'amount' ? AMOUNT_MISSING : null,
    displayText: displayTypedAmount(draft.typed),
    pressKey: (key: AmountKey) => {
      changeBillDraft({ typed: typeAmountKey(draft.typed, key) });
      if (mistake === 'amount') setMistake(null);
    },
    splitValue: splitValueFor(draft, people.otherName),
    openSplit: () => router.push(SPLIT_ROUTE),
    partValue: draft.part ?? 'None',
    openPart: money.parts.length > 0 ? () => router.push(BILL_PART_ROUTE) : undefined,
    save,
    hasTyped: hasTypedABill(draft),
    goBack: () => router.back(),
  };
}
