import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import { boardNoteQueryOptions } from '@/features/notes';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { authorOfNote } from '../../components/noteAuthor';
import { useHouseStats } from '../../components/useHouseStats';

const HOME_ROUTE = '/(tabs)/home' as Href;

const GOOD_TO_KNOW = [
  { title: 'Everything splits 50/50', subtitle: 'You can change it on each trip or bill.' },
  {
    title: 'The list comes from the sweep',
    subtitle: 'Walk the kitchen, mark what is low, done.',
  },
];

export function useFirstTimeScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const noteQuery = useQuery(boardNoteQueryOptions(familyId));
  const { stats } = useHouseStats();
  const note = noteQuery.data ?? null;
  const noteFromOther = note && !people.isMe(note.authorId) ? note : null;

  return {
    note: noteFromOther,
    noteAuthor: noteFromOther ? authorOfNote(noteFromOther, people, 'for you') : undefined,
    stats,
    goodToKnow: GOOD_TO_KNOW,
    goToBoard: () => router.replace(HOME_ROUTE),
  };
}
