import { useState } from 'react';

import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { capitaliseFirstLetter } from '@/library/text/countThings';
import { formatDayAndMonth } from '@/library/time/formatTime';

import { splitLabelFor } from '../../domain/split';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { useSetEntryQuestionMutation } from '../../query/useSetEntryQuestionMutation';

export function useQuestionScreen() {
  const router = useRouter();
  const { entryId } = useLocalSearchParams<{ entryId?: string }>();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const money = useMoneyQueries(familyId);
  const setQuestion = useSetEntryQuestionMutation();
  const [comment, setComment] = useState('');

  const entry = money.entries.find(candidate => candidate.id === entryId) ?? null;

  const send = () => {
    const question = comment.trim();
    if (!entry) return;
    if (question === '') {
      showToast.error({ title: 'Write something first', footerButtons: 1 });
      return;
    }
    const questionBefore = entry.question;
    setQuestion.mutate({ entryId: entry.id, question });
    router.back();
    showToast.success({
      title: `Sent to ${people.otherName}`,
      onUndo: () => setQuestion.mutate({ entryId: entry.id, question: questionBefore }),
      footerButtons: 1,
    });
  };

  return {
    isLoading: money.isLoading,
    isMissing: !money.isLoading && !entry,
    title: entry?.title ?? '',
    subtitle: entry
      ? `${people.youOrNameOf(entry.paidById)} paid ${formatMoney(entry.amountPaise)} on ${formatDayAndMonth(entry.spentAt)}. ${capitaliseFirstLetter(splitLabelFor(entry))}.`
      : '',
    questionBefore: entry?.question ?? null,
    paragraph: `${people.otherName} sees this on the line. The amount still counts until one of you changes it.`,
    sendLabel: `Send to ${people.otherName}`,
    comment,
    setComment,
    send,
    goBack: () => router.back(),
  };
}
