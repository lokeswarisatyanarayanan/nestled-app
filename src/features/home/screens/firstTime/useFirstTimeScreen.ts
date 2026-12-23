import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { notesQueryOptions, speakingOfNote } from '@/features/notes';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { HOME_ROUTES } from '../../domain/homeRoutes';

export function useFirstTimeScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const note = (notesQuery.data ?? []).find(each => !people.isMe(each.authorId)) ?? null;

  return {
    subtitle: note ? `${people.otherName} left you a note.` : undefined,
    note,
    noteSpeaking: note ? speakingOfNote(note, people, 'Just for you') : undefined,
    advice: `If something runs out, add it to the list. ${people.otherName} sees it straight away.`,
    addTheFirstThing: () => router.replace(HOME_ROUTES.list),
    lookAround: () => router.replace(HOME_ROUTES.home),
  };
}
