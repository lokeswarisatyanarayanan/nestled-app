import { hasItemName, isSameItemName, tidyItemName, withoutRepeatedNames } from './itemNames';
import { nameFromTyping } from './pickerGroups';

export const MOST_MATCHES = 5;
export const MOST_OFTEN_BOUGHT = 5;

export interface AddSuggestion {
  name: string;
  isOnList: boolean;
}

export interface AddSuggestionsInput {
  query: string;
  masterNames: string[];
  listNames: string[];
}

export interface AddSuggestions {
  matches: AddSuggestion[];
  nameToAdd: string | null;
}

function wordStartPosition(name: string, search: string): number {
  return name
    .toLocaleLowerCase()
    .split(' ')
    .findIndex(word => word.startsWith(search));
}

function matchingNames(masterNames: string[], search: string): string[] {
  const names = withoutRepeatedNames(masterNames);
  const wordStarts = names
    .filter(name => wordStartPosition(name, search) !== -1)
    .sort(
      (first, second) =>
        wordStartPosition(first, search) - wordStartPosition(second, search) ||
        first.length - second.length,
    );
  if (wordStarts.length > 0) return wordStarts;
  return names.filter(name => name.toLocaleLowerCase().includes(search));
}

export function buildAddSuggestions({
  query,
  masterNames,
  listNames,
}: AddSuggestionsInput): AddSuggestions {
  const search = tidyItemName(query).toLocaleLowerCase();
  if (search === '') return { matches: [], nameToAdd: null };

  const hasExactMatch = masterNames.some(name => isSameItemName(name, query));

  return {
    matches: matchingNames(masterNames, search)
      .slice(0, MOST_MATCHES)
      .map(name => ({ name, isOnList: hasItemName(listNames, name) })),
    nameToAdd: hasExactMatch ? null : nameFromTyping(query),
  };
}

export function oftenBoughtNames(usualNames: string[], listNames: string[]): string[] {
  return usualNames.filter(name => !hasItemName(listNames, name)).slice(0, MOST_OFTEN_BOUGHT);
}
