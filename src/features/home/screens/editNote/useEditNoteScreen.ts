import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import {
  boardNoteQueryOptions,
  lettersLeftLine,
  useEditNoteMutation,
  usePutNoteBackMutation,
  useTakeDownNoteMutation,
} from '@/features/notes';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';

const HOME_ROUTE = '/(tabs)/home' as Href;

export function useEditNoteScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const noteQuery = useQuery(boardNoteQueryOptions(familyId));
  const note = noteQuery.data ?? null;
  const [editedText, setEditedText] = useState<string | null>(null);
  const editNote = useEditNoteMutation();
  const takeDownNote = useTakeDownNoteMutation();
  const putNoteBack = usePutNoteBackMutation();
  const draft = editedText ?? note?.text ?? '';

  return {
    draft,
    setDraft: setEditedText,
    lettersLeft: lettersLeftLine(draft),
    cancel: () => router.back(),
    save: () => {
      if (draft.trim() === '') {
        haptics.warning();
        showToast.error({ title: 'Write something first', footerButtons: 2 });
        return;
      }
      editNote.mutate(draft);
      router.replace(HOME_ROUTE);
    },
    deleteNote: () => {
      takeDownNote.mutate();
      router.replace(HOME_ROUTE);
      showToast.info({
        title: 'Note deleted',
        onUndo: note ? () => putNoteBack.mutate(note) : undefined,
        footerButtons: 1,
        aboveTabBar: true,
      });
    },
  };
}
