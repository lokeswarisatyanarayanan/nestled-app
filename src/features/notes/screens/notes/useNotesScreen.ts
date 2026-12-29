import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { sounds } from '@/library/sound/sounds';

import { notesViewFor } from './notesView';
import { ownNoteAuthor, speakingOfNote } from '../../domain/noteAuthor';
import { NOTE_ROUTES } from '../../domain/noteRoutes';
import { quickRepliesFor } from '../../domain/quickReplies';
import { notesQueryOptions } from '../../query/notesQueryOptions';
import { usePostNoteMutation } from '../../query/useNoteMutations';

export interface NoteOffer {
  label: string;
  onPress: () => void;
}

export function useNotesScreen(offer: NoteOffer | null) {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const view = notesViewFor(notesQuery.data ?? [], people);
  const { newest } = view;
  const postNote = usePostNoteMutation();
  const replies = quickRepliesFor({
    newestIsTheirs: newest !== null && !view.newestIsMine,
    offerLabel: offer?.label ?? null,
  });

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
    replies: replies.map(reply => ({
      key: reply.text,
      label: reply.text,
      onPress: () => {
        if (reply.isOffer) offer?.onPress();
        postNote.mutate(reply.text);
        haptics.success();
        sounds.tape();
      },
    })),
    earlier: view.earlier,
    emptyLine: people.other
      ? `Nobody has said a word. ${people.other.name} is right there.`
      : 'Nobody has said a word.',
    openNote: (noteId: string) => router.push(NOTE_ROUTES.edit(noteId)),
    writeNote: () => router.push(NOTE_ROUTES.write),
  };
}
