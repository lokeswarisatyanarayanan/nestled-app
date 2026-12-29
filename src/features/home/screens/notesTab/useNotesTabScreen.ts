import { useQuery } from '@tanstack/react-query';

import {
  findItemInText,
  listItemsQueryOptions,
  masterItemNamesQueryOptions,
  useClaimItemMutation,
} from '@/features/groceries';
import { notesQueryOptions, type NoteOffer } from '@/features/notes';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { itemToOffer, offerLabel } from '../../domain/noteOffer';

export function useNotesTabScreen(): { offer: NoteOffer | null } {
  const { familyId, userId } = useCurrentSession();
  const notesQuery = useQuery(notesQueryOptions(familyId));
  const namesQuery = useQuery(masterItemNamesQueryOptions());
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const claimItem = useClaimItemMutation();
  const newest = notesQuery.data?.[0] ?? null;

  const item = itemToOffer({
    newestNote: newest ? { text: newest.text, isMine: newest.authorId === userId } : null,
    itemNames: namesQuery.data ?? [],
    namesIAmGetting: (listQuery.data ?? [])
      .filter(listItem => listItem.gettingById === userId)
      .map(listItem => listItem.name),
    findItemInText,
  });

  if (!item) return { offer: null };

  return {
    offer: {
      label: offerLabel(item),
      onPress: () => {
        claimItem.mutate({ name: item });
        haptics.medium();
        showToast.success({
          title: `${item} is yours to get`,
          aboveTabBar: true,
          footerButtons: 1,
        });
      },
    },
  };
}
