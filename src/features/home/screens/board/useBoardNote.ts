import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import {
  findItemInText,
  kitchenItemsQueryOptions,
  masterItemNamesQueryOptions,
  useClaimItemMutation,
} from '@/features/groceries';
import {
  boardNoteQueryOptions,
  usePutNoteBackMutation,
  useTakeDownNoteMutation,
} from '@/features/notes';
import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { authorOfNote } from '../../components/noteAuthor';

const WRITE_NOTE_ROUTE = '/write-note' as Href;
const EDIT_NOTE_ROUTE = '/edit-note' as Href;

export interface BoardNoteAction {
  label: string;
  variant: 'solid' | 'outlined';
  onPress: () => void;
}

export function useBoardNote() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const noteQuery = useQuery(boardNoteQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const masterQuery = useQuery(masterItemNamesQueryOptions());
  const claimItem = useClaimItemMutation();
  const takeDownNote = useTakeDownNoteMutation();
  const putNoteBack = usePutNoteBackMutation();

  const note = noteQuery.data ?? null;
  const itemNames = [
    ...(kitchenQuery.data ?? []).map(item => item.name),
    ...(masterQuery.data ?? []),
  ];
  const isMine = note ? people.isMe(note.authorId) : false;
  const mentionedItem = note && !isMine ? findItemInText(note.text, itemNames) : null;
  const actions: BoardNoteAction[] = [];

  if (note && !isMine) {
    actions.push(
      mentionedItem
        ? {
            label: 'I will get it',
            variant: 'solid',
            onPress: () => {
              claimItem.mutate({ name: mentionedItem });
              showToast.success({
                title: `${mentionedItem} is yours to get`,
                footerButtons: 1,
                aboveTabBar: true,
              });
            },
          }
        : { label: 'Write back', variant: 'solid', onPress: () => router.push(WRITE_NOTE_ROUTE) },
    );
  }

  if (note) {
    actions.push(
      isMine
        ? { label: 'Edit', variant: 'outlined', onPress: () => router.push(EDIT_NOTE_ROUTE) }
        : {
            label: 'Take it down',
            variant: 'outlined',
            onPress: () => {
              takeDownNote.mutate();
              showToast.info({
                title: 'Note taken down',
                onUndo: () => putNoteBack.mutate(note),
                footerButtons: 1,
                aboveTabBar: true,
              });
            },
          },
    );
  }

  return {
    note,
    author: note ? authorOfNote(note, people) : undefined,
    actions,
    isMine,
    isLoading: noteQuery.isPending,
    hasFailed: noteQuery.isError,
    tryAgain: () => noteQuery.refetch(),
  };
}
