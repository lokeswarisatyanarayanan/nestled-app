import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { sounds } from '@/library/sound/sounds';

import { useSetEntryUndoneMutation } from './useChangeEntryMutations';
import { useSaveEntryMutation } from './useSaveEntryMutation';
import { displayTypedAmount, paiseFromTyped, typedFromText } from '../domain/amountTyping';
import { owedPaiseOfDraft, splitValueFor } from '../domain/billDraft';
import { activityDetailFor, activityTextFor } from '../domain/entryWording';
import type { BoughtAt } from '../domain/moneyEntry';
import { GROCERIES_PART_NAME } from '../domain/monthPlan';
import { changeBillDraft, useBillDraftStore } from '../state/billDraftStore';
import { markBillSaved } from '../state/savedBillStore';

const AMOUNT_MISSING = 'Type the amount first';
const TITLE_WHEN_EMPTY = 'Shop';
const MONEY_TAB_ROUTE = '/(tabs)/money' as Href;
const SPLIT_ROUTE = '/split' as Href;

interface ReceiptSave {
  boughtAt: BoughtAt;
  deliveryFeePaise: number;
  savedWords: string;
}

export function useBillFromReceipt() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const draft = useBillDraftStore();
  const saveEntry = useSaveEntryMutation();
  const setUndone = useSetEntryUndoneMutation();
  const [amountIsMissing, setAmountIsMissing] = useState(false);

  const save = ({ boughtAt, deliveryFeePaise, savedWords }: ReceiptSave): boolean => {
    const amountPaise = paiseFromTyped(draft.typed);
    if (amountPaise === 0) {
      haptics.error();
      setAmountIsMissing(true);
      return false;
    }
    const entryId = createDocumentId();
    const title = draft.title.trim() || TITLE_WHEN_EMPTY;
    const owedPaise = owedPaiseOfDraft(draft, people.other !== null);

    saveEntry.mutate({
      entryId,
      familyId,
      title,
      amountPaise,
      paidById: userId,
      owedPaise,
      part: draft.part ?? GROCERIES_PART_NAME,
      boughtAt,
      deliveryFeePaise,
      activityText: activityTextFor(title),
      activityDetail: activityDetailFor(amountPaise, owedPaise),
    });
    markBillSaved(entryId);
    haptics.success();
    sounds.coin();
    router.dismissTo(MONEY_TAB_ROUTE);
    showToast.success({
      title: savedWords,
      onUndo: () => setUndone.mutate({ entryId, isUndone: true }),
      footerButtons: 1,
      aboveTabBar: true,
    });
    return true;
  };

  return {
    whereFrom: draft.title,
    setWhereFrom: (title: string) => changeBillDraft({ title }),
    paidText: displayTypedAmount(draft.typed),
    setPaidText: (text: string) => {
      changeBillDraft({ typed: typedFromText(text) });
      setAmountIsMissing(false);
    },
    paidError: amountIsMissing ? AMOUNT_MISSING : null,
    splitValue: splitValueFor(draft, people.otherName),
    openSplit: () => router.push(SPLIT_ROUTE),
    save,
  };
}
