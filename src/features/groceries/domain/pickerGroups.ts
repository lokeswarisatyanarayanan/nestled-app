import { hasItemName, isSameItemName, tidyItemName, withoutRepeatedNames } from './itemNames';
import type { MasterItem, MasterList } from './MasterItem';

export interface PickerGroup {
  name: string;
  itemNames: string[];
}

export interface PickerInput {
  query: string;
  masterList: MasterList;
  ownNames: string[];
  pickedNames: string[];
  hiddenNames: string[];
}

export interface PickerResult {
  groups: PickerGroup[];
  nameToAdd: string | null;
}

export const OWN_GROUP_NAME = 'Your own';
export const OTHER_GROUP_NAME = 'Everything else';

function capitaliseFirstLetter(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}

export function nameFromTyping(query: string): string {
  return capitaliseFirstLetter(tidyItemName(query));
}

function groupNameOf(masterList: MasterList, item: MasterItem): string {
  const category =
    masterList.categories.find(known => known.id === item.categoryId) ??
    masterList.categories.find(known => isSameItemName(known.name, item.category ?? ''));
  return category?.name ?? (tidyItemName(item.category ?? '') || OTHER_GROUP_NAME);
}

function groupNamesInOrder(masterList: MasterList): string[] {
  return withoutRepeatedNames([
    ...masterList.categories.map(category => category.name),
    ...masterList.items.map(item => groupNameOf(masterList, item)),
  ]);
}

export function buildPickerGroups({
  query,
  masterList,
  ownNames,
  pickedNames,
  hiddenNames,
}: PickerInput): PickerResult {
  const search = tidyItemName(query).toLocaleLowerCase();
  const masterNames = masterList.items.map(item => item.name);
  const isShown = (name: string) =>
    !hasItemName(hiddenNames, name) && name.toLocaleLowerCase().includes(search);

  const ownItemNames = withoutRepeatedNames([...ownNames, ...pickedNames]).filter(
    name => !hasItemName(masterNames, name),
  );
  const shownOwnNames = ownItemNames.filter(
    name => hasItemName(pickedNames, name) || isShown(name),
  );

  const groups: PickerGroup[] = [];
  if (shownOwnNames.length > 0) {
    groups.push({ name: OWN_GROUP_NAME, itemNames: shownOwnNames });
  }

  groupNamesInOrder(masterList).forEach(groupName => {
    const itemNames = withoutRepeatedNames(
      masterList.items
        .filter(item => groupNameOf(masterList, item) === groupName)
        .map(item => item.name),
    ).filter(isShown);
    if (itemNames.length > 0) groups.push({ name: groupName, itemNames });
  });

  const everyName = [...masterNames, ...ownItemNames, ...hiddenNames];
  const hasExactMatch = everyName.some(name => isSameItemName(name, query));

  return {
    groups,
    nameToAdd: search !== '' && !hasExactMatch ? nameFromTyping(query) : null,
  };
}
