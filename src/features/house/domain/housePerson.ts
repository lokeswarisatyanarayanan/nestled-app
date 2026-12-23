export interface HousePerson {
  userId: string;
  name: string;
}

export const CREATOR_COLOR = '#7E1F24';
export const JOINER_COLOR = '#1F2B31';

export const DEFAULT_HOUSE_NAME = 'Ours';
export const DEFAULT_MONTHLY_BUDGET_PAISE = 800000;

export function initialsOf(name: string): string {
  const firstLetter = [...name.trim()][0] ?? '?';
  return firstLetter.toLocaleUpperCase();
}

export function houseNameOrDefault(name: string): string {
  return name.trim() === '' ? DEFAULT_HOUSE_NAME : name.trim();
}
