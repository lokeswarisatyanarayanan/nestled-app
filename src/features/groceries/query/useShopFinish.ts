import { useQuery } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { activeTripQueryOptions } from './activeTripQueryOptions';
import { listItemsQueryOptions } from './listItemsQueryOptions';
import { useFinishShopMutation } from './tripMutations';
import { planShopFinish } from '../domain/shopFinishPlan';

export interface ShopFinish {
  isLoading: boolean;
  boughtNames: string[];
  stayingNames: string[];
  finish: () => Promise<number>;
}

export function useShopFinish(): ShopFinish {
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const finishShop = useFinishShopMutation();
  const plan = planShopFinish(listQuery.data ?? []);

  return {
    isLoading: listQuery.isPending,
    boughtNames: plan.boughtItems.map(item => item.name),
    stayingNames: plan.stayingItems.map(item => item.name),
    finish: async () => {
      await finishShop.mutateAsync({
        boughtItems: plan.boughtItems,
        tripId: tripQuery.data?.id ?? null,
      });
      return plan.boughtItems.length;
    },
  };
}
