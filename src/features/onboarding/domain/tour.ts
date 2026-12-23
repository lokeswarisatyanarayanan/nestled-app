export type TourTrackNumber = 0 | 1 | 2;

export const TOUR_TRACK_COUNT = 3;

export const TOUR_NOTE = 'Finished the coffee, sorry.';

export const TOUR_LEVEL_NAMES = ['Plenty', 'Low', 'Out'] as const;

export const TOUR_LEVEL_COUNT = TOUR_LEVEL_NAMES.length;

export interface TourProgress {
  typedLetters: number;
  level: number;
  coinIsSplit: boolean;
}

export const TOUR_START: TourProgress = { typedLetters: 0, level: 0, coinIsSplit: false };

const TRACK_TITLES = ['Leave a note', 'Turn the reel', 'Split it, settle it'] as const;

const TRACK_HINTS = [
  'Tap the tape to write on it.',
  'Tap it when something runs low.',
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

export function nextLevel(level: number): number {
  return (level + 1) % TOUR_LEVEL_COUNT;
}

export function messageOfTrack(track: TourTrackNumber, progress: TourProgress): string {
  if (track === 0) {
    return noteIsFinished(progress) ? 'It is on the other phone already.' : '';
  }
  if (track === 1) {
    return progress.level === 0
      ? 'Coffee beans, plenty.'
      : `Coffee is ${TOUR_LEVEL_NAMES[progress.level].toLowerCase()}. It is on the list now.`;
  }
  return progress.coinIsSplit ? '₹620 each. Dev owes you.' : 'You paid ₹1,240.';
}
