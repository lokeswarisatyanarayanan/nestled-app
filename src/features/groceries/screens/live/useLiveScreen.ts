import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { hasItemName, houseItemId } from '../../domain/itemNames';
import { countPicked } from '../../domain/ListItem';
import { categoryOfName } from '../../domain/MasterItem';
import { nameFromTyping } from '../../domain/pickerGroups';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useAddListItemsMutation, useRemoveListItemsMutation } from '../../query/listMutations';
import { useMasterList } from '../../query/useMasterList';

export function useLiveScreen() {
  const router = useRouter();
  const people = usePeople();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const addItems = useAddListItemsMutation();
  const removeItems = useRemoveListItemsMutation();
  const [typedName, setTypedName] = useState('');
  const items = listQuery.data ?? [];
  const trip = tripQuery.data ?? null;
  const shopperName = trip ? people.nameOf(trip.shopperId) : people.otherName;

  const sendToShopper = () => {
    const name = nameFromTyping(typedName);
    if (name === '') {
      showToast.error({ title: 'Type something first', footerButtons: 1 });
      return;
    }
    if (
      hasItemName(
        items.map(item => item.name),
        name,
      )
    ) {
      showToast.info({ title: `${name} is already on the list`, footerButtons: 1 });
      setTypedName('');
      return;
    }
    addItems.mutate([
      {
        name,
        category: categoryOfName(masterList, name),
        reason: null,
        isPicked: false,
        gettingById: null,
      },
    ]);
    setTypedName('');
    showToast.info({
      title: `${name} is on ${shopperName}’s list`,
      onUndo: () => removeItems.mutate([houseItemId(familyId, name)]),
      footerButtons: 1,
    });
  };

  return {
    isSomeoneShopping: trip !== null,
    title: trip ? `${shopperName} is at the shop` : 'Nobody is at the shop',
    subtitle: trip
      ? `${countPicked(items)} of ${items.length} picked up so far.`
      : 'The trip has finished.',
    items,
    shopperName,
    typedName,
    setTypedName,
    sendToShopper,
    goBack: () => router.back(),
  };
}
