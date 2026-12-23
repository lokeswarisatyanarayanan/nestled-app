import { useMemo, useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useSurface } from '@/library/design/surface/useSurface';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { buildAddSuggestions, oftenBoughtNames } from '../../domain/addSuggestions';
import { hasItemName, houseItemId, tidyItemName } from '../../domain/itemNames';
import { categoryOfName } from '../../domain/MasterItem';
import { nameFromTyping } from '../../domain/pickerGroups';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useAddListItemsMutation, useRemoveListItemsMutation } from '../../query/listMutations';
import { useMasterList } from '../../query/useMasterList';

export interface AddToListOptions {
  startsPicked: boolean;
  aboveTabBar: boolean;
  toastAboveButtons: number;
  suggestsOftenBought: boolean;
  onTypingChange?: (isTyping: boolean) => void;
}

export function useAddToListField({
  startsPicked,
  aboveTabBar,
  toastAboveButtons,
  suggestsOftenBought,
  onTypingChange,
}: AddToListOptions) {
  const surface = useSurface();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const addItems = useAddListItemsMutation();
  const removeItems = useRemoveListItemsMutation();
  const kitchenQuery = useQuery({
    ...kitchenItemsQueryOptions(familyId),
    enabled: suggestsOftenBought,
  });
  const [query, setQueryText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const listNames = useMemo(() => (listQuery.data ?? []).map(item => item.name), [listQuery.data]);
  const masterNames = useMemo(() => masterList.items.map(item => item.name), [masterList]);
  const suggestions = useMemo(
    () => buildAddSuggestions({ query, masterNames, listNames }),
    [query, masterNames, listNames],
  );
  const kitchenNames = useMemo(
    () => (kitchenQuery.data ?? []).map(item => item.name),
    [kitchenQuery.data],
  );
  const showsOftenBought =
    suggestsOftenBought &&
    tidyItemName(query) === '' &&
    (isFocused || (listQuery.isSuccess && listNames.length === 0));
  const toastPlacement = {
    surface: surface.name,
    aboveTabBar,
    footerButtons: toastAboveButtons,
  };

  const setQuery = (text: string) => {
    setQueryText(text);
    onTypingChange?.(tidyItemName(text) !== '');
  };

  const addName = (name: string) => {
    setQuery('');
    if (hasItemName(listNames, name)) {
      showToast.info({ title: `${name} is already on the list`, ...toastPlacement });
      return;
    }
    addItems.mutate([
      {
        name,
        category: categoryOfName(masterList, name),
        reason: null,
        isPicked: startsPicked,
        gettingById: null,
      },
    ]);
    showToast.success({
      title: startsPicked ? `${name} is in the trolley` : `${name} is on the list`,
      onUndo: () => removeItems.mutate([houseItemId(familyId, name)]),
      ...toastPlacement,
    });
  };

  const addTyped = () => {
    if (tidyItemName(query) === '') {
      showToast.error({ title: 'Type something first', ...toastPlacement });
      return;
    }
    const exactMatch = suggestions.matches.find(
      match => match.name.toLocaleLowerCase() === tidyItemName(query).toLocaleLowerCase(),
    );
    addName(exactMatch?.name ?? nameFromTyping(query));
  };

  return {
    query,
    setQuery,
    setIsFocused,
    oftenBought: showsOftenBought ? oftenBoughtNames(kitchenNames, listNames) : [],
    matches: suggestions.matches,
    nameToAdd: suggestions.nameToAdd,
    addName,
    addTyped,
  };
}
