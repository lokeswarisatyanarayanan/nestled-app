import { useMemo, useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { haptics } from '@/library/haptics/haptics';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { sounds } from '@/library/sound/sounds';

import {
  addedHeading,
  addPageRows,
  addTargetFrom,
  leaveWordFor,
  oftenBoughtFor,
  withNewestFirst,
  withoutName,
} from '../../domain/addPage';
import { hasItemName, houseItemId, tidyItemName } from '../../domain/itemNames';
import { categoryOfName } from '../../domain/MasterItem';
import { nameFromTyping } from '../../domain/pickerGroups';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useStopTrackingItemsMutation, useTrackItemsMutation } from '../../query/kitchenMutations';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useAddListItemsMutation, useRemoveListItemsMutation } from '../../query/listMutations';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';
import { markJustAdded } from '../../state/justAddedStore';

export function useAddScreen() {
  const router = useRouter();
  const { to } = useLocalSearchParams<{ to?: string }>();
  const target = addTargetFrom(to);
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const addToList = useAddListItemsMutation();
  const takeOffList = useRemoveListItemsMutation();
  const trackInKitchen = useTrackItemsMutation();
  const stopTracking = useStopTrackingItemsMutation();
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState<string[]>([]);

  const masterNames = useMemo(() => masterList.items.map(item => item.name), [masterList]);
  const listNames = useMemo(() => (listQuery.data ?? []).map(item => item.name), [listQuery.data]);
  const kitchenNames = useMemo(
    () => (kitchenQuery.data ?? []).map(item => item.name),
    [kitchenQuery.data],
  );
  const addsToKitchen = target === 'kitchen';
  const existingNames = addsToKitchen ? kitchenNames : listNames;
  const isSearching = tidyItemName(query) !== '';

  const add = (name: string) => {
    setQuery('');
    if (hasItemName(existingNames, name)) {
      haptics.select();
      return;
    }
    const category = categoryOfName(masterList, name);
    if (addsToKitchen) trackInKitchen.mutate([{ name, category }]);
    else addToList.mutate([{ name, category, reason: null, isPicked: false, gettingById: null }]);
    haptics.medium();
    sounds.chrome();
    setAdded(current => withNewestFirst(current, name));
  };

  const undo = (name: string) => {
    const itemId = houseItemId(familyId, name);
    if (addsToKitchen) stopTracking.mutate([itemId]);
    else takeOffList.mutate([itemId]);
    setAdded(current => withoutName(current, name));
  };

  return {
    surface: target === 'shop' ? ('ink' as const) : ('paper' as const),
    fieldLabel: addsToKitchen ? 'Add to the kitchen' : 'Add to the list',
    query,
    setQuery,
    leaveWord: leaveWordFor(added.length),
    isSearching,
    rows: addPageRows({ query, masterNames, existingNames, target }).map(row => ({
      ...row,
      onAdd: row.nameToAdd === null ? undefined : () => add(row.nameToAdd ?? row.title),
    })),
    addedHeading: addedHeading(added.length),
    added: added.map(name => ({ name, undo: () => undo(name) })),
    oftenBought: oftenBoughtFor({ target, masterNames, kitchenNames, listNames }),
    add,
    addTyped: () => {
      if (!isSearching) {
        haptics.error();
        return;
      }
      const exact = masterNames.find(
        name => name.toLocaleLowerCase() === tidyItemName(query).toLocaleLowerCase(),
      );
      add(exact ?? nameFromTyping(query));
    },
    leave: () => {
      if (!addsToKitchen) markJustAdded(added);
      if (router.canGoBack()) router.back();
      else router.replace(groceryRoutes.list);
    },
  };
}
