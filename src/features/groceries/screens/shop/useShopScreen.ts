import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { countThings } from '@/library/text/countThings';

import { countPicked } from '../../domain/ListItem';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useSetPickedMutation } from '../../query/listMutations';
import { useLeaveShopMutation } from '../../query/tripMutations';
import { groceryRoutes } from '../../routes';

export function useShopScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const setPicked = useSetPickedMutation();
  const leaveShop = useLeaveShopMutation();
  const items = listQuery.data ?? [];
  const pickedCount = countPicked(items);
  const leftCount = items.length - pickedCount;

  const finish = () => {
    if (pickedCount > 0) {
      router.push(groceryRoutes.putAway);
      return;
    }
    leaveShop.mutate({ tripId: tripQuery.data?.id ?? null, pickedItemIds: [] });
    router.replace(groceryRoutes.list);
  };

  return {
    title: leftCount === 0 && items.length > 0 ? 'Got everything' : `${leftCount} left`,
    items,
    togglePicked: (itemId: string, isPicked: boolean) =>
      setPicked.mutate({ itemId, isPicked: !isPicked }),
    addSomething: () => router.push(groceryRoutes.aisle),
    finishLabel:
      pickedCount > 0 ? `Finish with ${countThings(pickedCount)}` : 'Leave without buying',
    finish,
    goBack: () => router.back(),
  };
}
