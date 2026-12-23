import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { countThings } from '@/library/text/countThings';

import { useItemPicker } from '../../components/itemPicker/useItemPicker';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useTrackItemsMutation } from '../../query/kitchenMutations';

export function useSweepAddScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const trackItems = useTrackItemsMutation();
  const hiddenNames = useMemo(
    () => (kitchenQuery.data ?? []).map(item => item.name),
    [kitchenQuery.data],
  );
  const picker = useItemPicker({ hiddenNames });
  const pickedCount = picker.pickedItems.length;

  const trackPicked = () => {
    if (pickedCount === 0) return;
    trackItems.mutate(picker.pickedItems);
    router.back();
  };

  return {
    picker,
    hasPicked: pickedCount > 0,
    trackLabel: pickedCount > 0 ? `Track ${countThings(pickedCount)}` : 'Pick something',
    trackPicked,
    goBack: () => router.back(),
  };
}
