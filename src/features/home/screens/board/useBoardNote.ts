import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { notesQueryOptions, whoSaidItWhen } from '@/features/notes';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { HOME_ROUTES } from '../../domain/homeRoutes';

export function useBoardNote() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const newest = notesQuery.data?.[0] ?? null;
  const writeNote = () => router.push(HOME_ROUTES.writeNote);

  return {
    isLoading: notesQuery.isPending,
    hasFailed: notesQuery.isError,
    tryAgain: () => void notesQuery.refetch(),
    text: newest?.text ?? '',
    whoSaidIt: newest ? whoSaidItWhen(newest, people) : '',
    writeNote,
    openTape: newest ? () => router.push(HOME_ROUTES.notes) : writeNote,
    tapeLabel: newest ? 'Open all notes' : 'Write the first note',
  };
}
