import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { notesRepository } from '../data/notesRepository';
import type { Note } from '../domain/note';

const COULD_NOT_SAVE = 'Could not save that. Try again.';

function showSaveError(): void {
  showToast.error({ title: COULD_NOT_SAVE });
}

export function usePostNoteMutation() {
  const { familyId, userId } = useCurrentSession();

  return useMutation({
    mutationFn: (text: string) => notesRepository.postNote({ familyId, authorId: userId, text }),
    onError: showSaveError,
  });
}

export function useEditNoteMutation() {
  const { familyId } = useCurrentSession();

  return useMutation({
    mutationFn: (text: string) => notesRepository.editNote(familyId, text),
    onError: showSaveError,
  });
}

export function useTakeDownNoteMutation() {
  const { familyId } = useCurrentSession();

  return useMutation({
    mutationFn: () => notesRepository.takeDownNote(familyId),
    onError: showSaveError,
  });
}

export function usePutNoteBackMutation() {
  const { familyId } = useCurrentSession();

  return useMutation({
    mutationFn: (note: Note) => notesRepository.putNoteBack(familyId, note),
    onError: showSaveError,
  });
}
