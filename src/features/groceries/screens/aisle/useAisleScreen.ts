import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { countThings } from '@/library/text/countThings';

import { useItemPicker } from '../../components/itemPicker/useItemPicker';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useAddListItemsMutation } from '../../query/listMutations';

export function useAisleScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const addItems = useAddListItemsMutation();
  const hiddenNames = useMemo(
    () => (listQuery.data ?? []).map(item => item.name),
    [listQuery.data],
  );
  const picker = useItemPicker({ hiddenNames });
  const pickedCount = picker.pickedItems.length;

  const addPickedUp = () => {
    if (pickedCount === 0) return;
    addItems.mutate(
      picker.pickedItems.map(item => ({
        ...item,
        reason: null,
        isPicked: true,
        gettingById: null,
      })),
    );
    router.back();
  };

  return {
    picker,
    hasPicked: pickedCount > 0,
    addLabel: pickedCount > 0 ? `Add ${countThings(pickedCount)}, picked up` : 'Pick something',
    addPickedUp,
    goBack: () => router.back(),
  };
}
