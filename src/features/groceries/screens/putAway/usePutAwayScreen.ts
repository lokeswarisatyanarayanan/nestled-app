import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import type { ListItem } from '../../domain/ListItem';
import { planPutAway } from '../../domain/putAwayPlan';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useSetPickedMutation } from '../../query/listMutations';
import { usePutAwayMutation } from '../../query/tripMutations';
import { groceryRoutes } from '../../routes';

function subtitleFor(item: ListItem): string {
  if (!item.isPicked) return 'Stays on the list';
  return item.reason ? `Was ${item.reason}, now plenty` : 'Just this trip';
}

export function usePutAwayScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const setPicked = useSetPickedMutation();
  const putAway = usePutAwayMutation();
  const items = listQuery.data ?? [];

  const updateKitchen = () => {
    const plan = planPutAway(
      items,
      items.filter(item => item.isPicked).map(item => item.id),
      (kitchenQuery.data ?? []).map(item => item.name),
    );
    putAway.mutate({ plan, tripId: tripQuery.data?.id ?? null });
    router.replace(groceryRoutes.total(plan.boughtItems.length));
  };

  return {
    rows: items.map(item => ({
      id: item.id,
      title: item.name,
      subtitle: subtitleFor(item),
      isTicked: item.isPicked,
      toggle: () => setPicked.mutate({ itemId: item.id, isPicked: !item.isPicked }),
    })),
    updateKitchen,
    goBack: () => router.back(),
  };
}
