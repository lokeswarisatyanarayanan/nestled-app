import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { notesViewFor } from './notesView';
import { ownNoteAuthor, speakingOfNote } from '../../domain/noteAuthor';
import { NOTE_ROUTES } from '../../domain/noteRoutes';
import { notesQueryOptions } from '../../query/notesQueryOptions';

export function useNotesScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const view = notesViewFor(notesQuery.data ?? [], people);
  const { newest } = view;

  return {
    isLoading: notesQuery.isPending,
    hasFailed: notesQuery.isError,
    tryAgain: () => notesQuery.refetch(),
    newest,
    newestSpeaking: newest && !view.newestIsMine ? speakingOfNote(newest, people) : undefined,
    newestAuthor: newest && view.newestIsMine ? ownNoteAuthor(newest, people) : undefined,
    newestAction:
      newest && view.newestIsMine
        ? {
            label: 'Edit',
            accessibilityLabel: 'Edit your note',
            onPress: () => router.push(NOTE_ROUTES.edit(newest.id)),
          }
        : undefined,
    earlier: view.earlier,
    emptyLine: people.other
      ? `Nobody has said a word. ${people.other.name} is right there.`
      : 'Nobody has said a word.',
    openNote: (noteId: string) => router.push(NOTE_ROUTES.edit(noteId)),
    writeNote: () => router.push(NOTE_ROUTES.write),
  };
}
