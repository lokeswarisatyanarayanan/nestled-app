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
  return useMutation({
    mutationFn: ({ noteId, text }: { noteId: string; text: string }) =>
      notesRepository.editNote(noteId, text),
    onError: showSaveError,
  });
}

export function useDeleteNoteMutation() {
  return useMutation({
    mutationFn: (noteId: string) => notesRepository.deleteNote(noteId),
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
