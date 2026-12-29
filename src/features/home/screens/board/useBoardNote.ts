import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { notesQueryOptions } from '@/features/notes';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { formatShortTimeAgo } from '@/library/time/formatTime';

import { HOME_ROUTES } from '../../domain/homeRoutes';
import { lastNoteFor } from '../../domain/homeRows';

export function useBoardNote() {
  const router = useRouter();
  const { familyId, other } = useCurrentSession();
  const people = usePeople();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const newest = notesQuery.data?.[0] ?? null;
  const words = lastNoteFor({
    note: newest
      ? {
          text: newest.text,
          isMine: people.isMe(newest.authorId),
          authorName: people.nameOf(newest.authorId),
          ago: formatShortTimeAgo(newest.createdAt),
        }
      : null,
    otherName: other ? people.otherName : null,
  });
  const writeNote = () => router.push(HOME_ROUTES.writeNote);

  return {
    isLoading: notesQuery.isPending,
    hasFailed: notesQuery.isError,
    tryAgain: () => void notesQuery.refetch(),
    title: words.title,
    text: words.text,
    by: words.by,
    word: words.word,
    wordLabel: words.word === 'Reply' ? 'Reply with a note' : 'Write a note',
    onWord: writeNote,
    openLabel: words.opensNotes ? 'Open notes' : 'Write a note',
    onOpen: words.opensNotes ? () => router.push(HOME_ROUTES.notes) : writeNote,
  };
}
