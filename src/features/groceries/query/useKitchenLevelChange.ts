import { useQuery } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useSetKitchenLevelMutation } from './kitchenMutations';
import { listItemsQueryOptions } from './listItemsQueryOptions';
import { useMasterList } from './useMasterList';
import { isSameItemName } from '../domain/itemNames';
import type { PressedKitchenLevel } from '../domain/kitchenLevelChange';
import { categoryOfName } from '../domain/MasterItem';

export function useKitchenLevelChange() {
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const setKitchenLevel = useSetKitchenLevelMutation();

  return (name: string, category: string | null, pressed: PressedKitchenLevel) =>
    setKitchenLevel.mutate({
      name,
      category: category ?? categoryOfName(masterList, name),
      pressed,
      listItem: (listQuery.data ?? []).find(item => isSameItemName(item.name, name)) ?? null,
    });
}
