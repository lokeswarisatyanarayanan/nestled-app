import { tokens } from '@/library/design/theme/tokens';

export interface HousePerson {
  userId: string;
  name: string;
}

export const CREATOR_COLOR = tokens.color.maraFace;
export const JOINER_COLOR = tokens.color.devFace;

export const DEFAULT_HOUSE_NAME = 'Ours';
export const DEFAULT_MONTHLY_BUDGET_PAISE = 800000;

export function initialsOf(name: string): string {
  const firstLetter = [...name.trim()][0] ?? '?';
  return firstLetter.toLocaleUpperCase();
}

export function houseNameOrDefault(name: string): string {
  return name.trim() === '' ? DEFAULT_HOUSE_NAME : name.trim();
}
