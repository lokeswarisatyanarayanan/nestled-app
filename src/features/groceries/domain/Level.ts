export type Level = 'plenty' | 'low' | 'out';

export const LEVELS: Level[] = ['plenty', 'low', 'out'];

export function needsBuying(level: Level): boolean {
  return level !== 'plenty';
}
