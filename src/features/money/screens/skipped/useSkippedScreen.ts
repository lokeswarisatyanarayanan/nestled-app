import { useRouter, type Href } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { useLogShopWithoutTotalMutation } from '../../query/useLogShopWithoutTotalMutation';

const HOME_TAB_ROUTE = '/(tabs)/home' as Href;

export function useSkippedScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const logShop = useLogShopWithoutTotalMutation();

  return {
    boxTitle: `What ${people.otherName} sees`,
    boxText: `“${people.me.name} finished a shop. No total logged.”`,
    finish: () => {
      logShop.mutate({ familyId, actorId: userId });
      router.dismissTo(HOME_TAB_ROUTE);
    },
    addTotalAfterAll: () => router.back(),
  };
}
