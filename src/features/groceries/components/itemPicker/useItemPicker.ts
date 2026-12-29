import { useEffect, useMemo, useRef, useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import type { ChipGroup } from '@/library/design/components/inputs/ChipPicker';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { hasItemName, isSameItemName } from '../../domain/itemNames';
import { categoryOfName } from '../../domain/MasterItem';
import { buildPickerGroups } from '../../domain/pickerGroups';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useMasterList } from '../../query/useMasterList';

export interface ItemPickerOptions {
  hiddenNames: string[];
  suggestedNames?: string[];
}

export interface PickedItem {
  name: string;
  category: string | null;
}

export interface ItemPicker {
  query: string;
  setQuery: (query: string) => void;
  chipGroups: ChipGroup[];
  nameToAdd: string | null;
  nameAlreadyThere: string | null;
  addTypedName: () => void;
  toggleName: (name: string) => void;
  pickedItems: PickedItem[];
}

export function useItemPicker({ hiddenNames, suggestedNames }: ItemPickerOptions): ItemPicker {
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const [query, setQuery] = useState('');
  const [pickedNames, setPickedNames] = useState<string[]>([]);
  const hasSuggested = useRef(false);

  useEffect(() => {
    if (hasSuggested.current || !suggestedNames || masterList.items.length === 0) return;
    hasSuggested.current = true;
    const masterNames = masterList.items.map(item => item.name);
    setPickedNames(suggestedNames.filter(name => hasItemName(masterNames, name)));
  }, [masterList, suggestedNames]);

  const ownNames = useMemo(
    () => [
      ...(kitchenQuery.data ?? []).map(item => item.name),
      ...(listQuery.data ?? []).map(item => item.name),
    ],
    [kitchenQuery.data, listQuery.data],
  );

  const { groups, nameToAdd } = useMemo(
    () => buildPickerGroups({ query, masterList, ownNames, pickedNames, hiddenNames }),
    [query, masterList, ownNames, pickedNames, hiddenNames],
  );

  const toggleName = (name: string) =>
    setPickedNames(current =>
      hasItemName(current, name)
        ? current.filter(pickedName => !isSameItemName(pickedName, name))
        : [...current, name],
    );

  return {
    query,
    setQuery,
    chipGroups: groups.map(group => ({
      name: group.name,
      items: group.itemNames.map(name => ({
        key: name,
        label: name,
        selected: hasItemName(pickedNames, name),
      })),
    })),
    nameToAdd,
    nameAlreadyThere: hiddenNames.find(name => isSameItemName(name, query)) ?? null,
    addTypedName: () => {
      if (!nameToAdd) return;
      toggleName(nameToAdd);
      setQuery('');
    },
    toggleName,
    pickedItems: pickedNames.map(name => ({ name, category: categoryOfName(masterList, name) })),
  };
}
