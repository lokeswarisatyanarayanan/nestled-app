import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { countThings } from '@/library/text/countThings';

import { useItemPicker } from '../../components/itemPicker/useItemPicker';
import { hasItemName } from '../../domain/itemNames';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useTrackItemsMutation } from '../../query/kitchenMutations';
import { groceryRoutes } from '../../routes';

const USUAL_FIRST_PICKS = ['Coffee beans', 'Oat milk', 'Dish soap', 'Bread', 'Rice'];
const NOTHING_HIDDEN: string[] = [];

export function usePickScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const trackItems = useTrackItemsMutation();
  const picker = useItemPicker({ hiddenNames: NOTHING_HIDDEN, suggestedNames: USUAL_FIRST_PICKS });
  const trackedNames = useMemo(
    () => (kitchenQuery.data ?? []).map(item => item.name),
    [kitchenQuery.data],
  );
  const pickedCount = picker.pickedItems.length;

  const continueToLevels = () => {
    const newItems = picker.pickedItems.filter(item => !hasItemName(trackedNames, item.name));
    if (newItems.length > 0) trackItems.mutate(newItems);
    router.push(groceryRoutes.seed);
  };

  return {
    picker,
    continueLabel: pickedCount > 0 ? `Continue with ${countThings(pickedCount)}` : 'Skip for now',
    continueToLevels,
    goBack: () => router.back(),
  };
}
