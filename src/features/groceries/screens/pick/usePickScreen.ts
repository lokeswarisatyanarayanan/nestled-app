import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { startOverAt } from '@/library/navigation/startOverAt';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useItemPicker } from '../../components/itemPicker/useItemPicker';
import { hasItemName } from '../../domain/itemNames';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useTrackItemsMutation } from '../../query/kitchenMutations';
import { groceryRoutes } from '../../routes';

const REGULARS_TICKED_TO_START = [
  'Milk',
  'Curd',
  'Eggs',
  'Onion',
  'Tomato',
  'Rice',
  'Coffee',
  'Dishwash',
];
const NOTHING_HIDDEN: string[] = [];

export function usePickScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const trackItems = useTrackItemsMutation();
  const picker = useItemPicker({
    hiddenNames: NOTHING_HIDDEN,
    suggestedNames: REGULARS_TICKED_TO_START,
  });
  const trackedNames = useMemo(
    () => (kitchenQuery.data ?? []).map(item => item.name),
    [kitchenQuery.data],
  );

  const openHouse = () => {
    const newItems = picker.pickedItems.filter(item => !hasItemName(trackedNames, item.name));
    if (newItems.length > 0) trackItems.mutate(newItems);
    startOverAt(router, groceryRoutes.home);
  };

  return {
    picker,
    openHouse,
    goBack: () => router.back(),
  };
}
