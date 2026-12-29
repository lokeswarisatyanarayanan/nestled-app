export type TourTrackNumber = 0 | 1 | 2;

export const TOUR_TRACK_COUNT = 3;

export const TOUR_NOTE = 'Finished the coffee, sorry.';

export type TourLevel = 'low' | 'out' | null;

export const TOUR_ITEM_NAME = 'Coffee';

const LEVELS_IN_ORDER: TourLevel[] = [null, 'low', 'out'];

const LEVEL_NAMES = { low: 'Low', out: 'Out' } as const;

export interface TourProgress {
  typedLetters: number;
  level: TourLevel;
  coinIsSplit: boolean;
}

export const TOUR_START: TourProgress = { typedLetters: 0, level: null, coinIsSplit: false };

const TRACK_TITLES = ['Leave a note', 'Say it is running out', 'Split it, settle it'] as const;

const TRACK_HINTS = [
  'Tap the tape to write on it.',
  'Tap it and it goes on the list.',
  'Tap the coin after a shop.',
] as const;

export function titleOfTrack(track: TourTrackNumber): string {
  return TRACK_TITLES[track];
}

export function hintOfTrack(track: TourTrackNumber): string {
  return TRACK_HINTS[track];
}

export function noteIsFinished(progress: TourProgress): boolean {
  return progress.typedLetters >= TOUR_NOTE.length;
}

export function typedNote(progress: TourProgress): string {
  return TOUR_NOTE.slice(0, progress.typedLetters);
}

export function nextLevel(level: TourLevel): TourLevel {
  return LEVELS_IN_ORDER[(LEVELS_IN_ORDER.indexOf(level) + 1) % LEVELS_IN_ORDER.length];
}

export function nameOfLevel(level: TourLevel): string {
  return level ? LEVEL_NAMES[level] : 'Plenty';
}

export function messageOfTrack(track: TourTrackNumber, progress: TourProgress): string {
  if (track === 0) {
    return noteIsFinished(progress) ? 'It is on the other phone already.' : '';
  }
  if (track === 1) {
    return progress.level
      ? `${TOUR_ITEM_NAME} is ${progress.level}. It is on the list.`
      : TOUR_ITEM_NAME;
  }
  return progress.coinIsSplit ? '₹620 each. Dev owes you.' : 'You paid ₹1,240.';
}
