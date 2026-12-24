import { buildAddSuggestions } from './addSuggestions';
import { hasItemName, isSameItemName } from './itemNames';

export type AddTarget = 'list' | 'kitchen' | 'shop';

export const MOST_OFTEN_BOUGHT_ON_PAGE = 6;

export function addTargetFrom(text: string | undefined): AddTarget {
  return text === 'kitchen' || text === 'shop' ? text : 'list';
}

export function alreadyThereWord(target: AddTarget): string {
  return target === 'kitchen' ? 'In the kitchen' : 'On the list';
}

export function addedHeading(addedCount: number): string {
  return addedCount === 1 ? 'Added' : `Added, ${addedCount}`;
}

export function leaveWordFor(addedCount: number): 'Cancel' | 'Done' {
  return addedCount > 0 ? 'Done' : 'Cancel';
}

export function withNewestFirst(added: string[], name: string): string[] {
  return [name, ...added.filter(addedName => !isSameItemName(addedName, name))];
}

export function withoutName(added: string[], name: string): string[] {
  return added.filter(addedName => !isSameItemName(addedName, name));
}

export interface AddPageRow {
  key: string;
  title: string;
  nameToAdd: string | null;
  alreadyThere: string | null;
}

interface AddPageRowsInput {
  query: string;
  masterNames: string[];
  existingNames: string[];
  target: AddTarget;
}

export function addPageRows({
  query,
  masterNames,
  existingNames,
  target,
}: AddPageRowsInput): AddPageRow[] {
  const suggestions = buildAddSuggestions({ query, masterNames, listNames: existingNames });
  const rows: AddPageRow[] = suggestions.matches.map(match => ({
    key: match.name,
    title: match.name,
    nameToAdd: match.isOnList ? null : match.name,
    alreadyThere: match.isOnList ? alreadyThereWord(target) : null,
  }));
  const typedName = suggestions.nameToAdd;

  if (typedName && !hasItemName(existingNames, typedName)) {
    rows.push({
      key: `new-${typedName}`,
      title: `Add “${typedName}”`,
      nameToAdd: typedName,
      alreadyThere: null,
    });
  }

  return rows;
}

interface OftenBoughtInput {
  target: AddTarget;
  masterNames: string[];
  kitchenNames: string[];
  listNames: string[];
}

export function oftenBoughtFor({
  target,
  masterNames,
  kitchenNames,
  listNames,
}: OftenBoughtInput): string[] {
  const usual = target === 'kitchen' ? masterNames : kitchenNames;
  const alreadyThere = target === 'kitchen' ? kitchenNames : listNames;

  return usual.filter(name => !hasItemName(alreadyThere, name)).slice(0, MOST_OFTEN_BOUGHT_ON_PAGE);
}

export function newestNamesLine(namesNewestFirst: string[]): string {
  const [first, second, ...others] = namesNewestFirst;
  if (!first) return '';
  if (!second) return first;
  if (others.length === 0) return `${first} and ${second}`;
  return `${first}, ${second} and ${others.length} more`;
}
