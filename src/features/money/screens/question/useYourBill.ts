import { useState } from 'react';

import { useRouter } from 'expo-router';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { usePeople } from '@/library/session/usePeople';
import { formatDayAndMonth } from '@/library/time/formatTime';

import { billHasChanged, owedAfterChange, splitWordsFor } from '../../domain/billChange';
import { activityDetailFor } from '../../domain/entryWording';
import type { MoneyEntry } from '../../domain/moneyEntry';
import { paiseFromRupeeTyping, rupeeTypingOf } from '../../domain/rupeeTyping';
import {
  usePutEntryBackMutation,
  useReplaceEntryMutation,
  useSetEntryUndoneMutation,
} from '../../query/useChangeEntryMutations';
import { useSetEntryQuestionMutation } from '../../query/useSetEntryQuestionMutation';

const AMOUNT_MISSING = 'Type the amount first';

export function useYourBill(entry: MoneyEntry) {
  const router = useRouter();
  const people = usePeople();
  const replaceEntry = useReplaceEntryMutation();
  const putEntryBack = usePutEntryBackMutation();
  const setUndone = useSetEntryUndoneMutation();
  const setQuestion = useSetEntryQuestionMutation();
  const [title, setTitle] = useState(entry.title);
  const [amount, setAmount] = useState(rupeeTypingOf(entry.amountPaise));
  const [amountIsMissing, setAmountIsMissing] = useState(false);

  const amountPaise = paiseFromRupeeTyping(amount);
  const after = { title: title.trim() || entry.title, amountPaise };
  const hasChanged = amountPaise > 0 && billHasChanged(entry, after);

  const saveChanges = () => {
    if (amountPaise === 0) {
      haptics.error();
      setAmountIsMissing(true);
      return;
    }
    router.back();
    if (!hasChanged) {
      if (entry.question) setQuestion.mutate({ entryId: entry.id, question: null });
      return;
    }
    const newEntryId = createDocumentId();
    const owedPaise = owedAfterChange(entry, amountPaise);

    replaceEntry.mutate({
      oldEntryId: entry.id,
      spentAt: entry.spentAt,
      entry: {
        entryId: newEntryId,
        familyId: entry.familyId,
        title: after.title,
        amountPaise,
        paidById: entry.paidById,
        owedPaise,
        part: entry.part,
        boughtAt: entry.boughtAt,
        deliveryFeePaise: entry.deliveryFeePaise,
        activityText: `changed ${after.title.toLocaleLowerCase()}`,
        activityDetail: activityDetailFor(amountPaise, owedPaise),
      },
    });
    showToast.success({
      title: 'Bill changed',
      onUndo: () => putEntryBack.mutate({ oldEntryId: entry.id, newEntryId }),
      footerButtons: 1,
      aboveTabBar: true,
    });
  };

  return {
    subtitle: `You paid on ${formatDayAndMonth(entry.spentAt)}.`,
    asked: entry.question
      ? {
          title: `${people.otherName} asked`,
          text: entry.question,
          itIsRight: () => {
            setQuestion.mutate({ entryId: entry.id, question: null });
            router.back();
            showToast.success({
              title: `${people.otherName} will see it is right`,
              footerButtons: 1,
              aboveTabBar: true,
            });
          },
        }
      : null,
    title,
    setTitle,
    amount,
    setAmount: (text: string) => {
      setAmount(rupeeTypingOf(paiseFromRupeeTyping(text)));
      setAmountIsMissing(false);
    },
    amountError: amountIsMissing ? AMOUNT_MISSING : null,
    splitWords: splitWordsFor(entry, amountPaise || entry.amountPaise),
    hasTyped: billHasChanged(entry, { title, amountPaise }),
    saveChanges,
    deleteBill: () => {
      setUndone.mutate({ entryId: entry.id, isUndone: true });
      router.back();
      showToast.info({
        title: 'Bill deleted',
        onUndo: () => setUndone.mutate({ entryId: entry.id, isUndone: false }),
        footerButtons: 1,
        aboveTabBar: true,
      });
    },
    cancel: () => router.back(),
  };
}
