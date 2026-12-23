import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import {
  findItemInText,
  kitchenItemsQueryOptions,
  masterItemNamesQueryOptions,
  useMarkOutMutation,
} from '@/features/groceries';
import { lettersLeftLine, usePostNoteMutation } from '@/features/notes';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';

const HOME_ROUTE = '/(tabs)/home' as Href;

export function useWriteNoteScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const [draft, setDraft] = useState('');
  const [suggestsMarkingOut, setSuggestsMarkingOut] = useState(true);
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const masterQuery = useQuery(masterItemNamesQueryOptions());
  const postNote = usePostNoteMutation();
  const markOut = useMarkOutMutation();

  const itemNames = [
    ...(kitchenQuery.data ?? []).map(item => item.name),
    ...(masterQuery.data ?? []),
  ];
  const mentionedItem = suggestsMarkingOut ? findItemInText(draft, itemNames) : null;
  const hasText = draft.trim() !== '';

  return {
    draft,
    setDraft,
    lettersLeft: lettersLeftLine(draft),
    mentionedItem,
    postLabel: hasText ? 'Post it' : 'Write something first',
    cancel: () => router.back(),
    markItOut: () => {
      if (!mentionedItem) return;
      markOut.mutate({ name: mentionedItem });
      setSuggestsMarkingOut(false);
      showToast.success({ title: `${mentionedItem} marked as out`, footerButtons: 1 });
    },
    keepAsNote: () => setSuggestsMarkingOut(false),
    post: () => {
      if (!hasText) {
        haptics.warning();
        showToast.error({ title: 'Write something first', footerButtons: 1 });
        return;
      }
      postNote.mutate(draft);
      router.replace(HOME_ROUTE);
    },
  };
}
