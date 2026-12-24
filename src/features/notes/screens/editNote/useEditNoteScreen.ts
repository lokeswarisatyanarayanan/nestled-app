import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { canChangeNote, lettersLeftLine } from '../../domain/note';
import { NOTE_ROUTES } from '../../domain/noteRoutes';
import { notesQueryOptions } from '../../query/notesQueryOptions';
import {
  useDeleteNoteMutation,
  useEditNoteMutation,
  usePutNoteBackMutation,
} from '../../query/useNoteMutations';

export function useEditNoteScreen() {
  const router = useRouter();
  const { noteId } = useLocalSearchParams<{ noteId?: string }>();
  const { familyId, userId } = useCurrentSession();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const note = (notesQuery.data ?? []).find(candidate => candidate.id === noteId) ?? null;
  const ownNote = note && canChangeNote(note, userId) ? note : null;
  const [editedText, setEditedText] = useState<string | null>(null);
  const editNote = useEditNoteMutation();
  const deleteNote = useDeleteNoteMutation();
  const putNoteBack = usePutNoteBackMutation();
  const draft = editedText ?? ownNote?.text ?? '';

  const goBack = () => (router.canGoBack() ? router.back() : router.replace(NOTE_ROUTES.notes));

  return {
    draft,
    setDraft: setEditedText,
    canChange: ownNote !== null,
    lettersLeft: lettersLeftLine(draft),
    cancel: goBack,
    hasTyped: editedText !== null && editedText !== (ownNote?.text ?? ''),
    save: () => {
      if (!ownNote) return goBack();
      if (draft.trim() === '') {
        haptics.warning();
        showToast.error({ title: 'Write something first', footerButtons: 2 });
        return;
      }
      editNote.mutate({ noteId: ownNote.id, text: draft });
      goBack();
    },
    deleteNote: () => {
      if (!ownNote) return goBack();
      deleteNote.mutate(ownNote.id);
      goBack();
      showToast.info({
        title: 'Note deleted',
        onUndo: () => putNoteBack.mutate(ownNote),
        footerButtons: 1,
        aboveTabBar: true,
      });
    },
  };
}
