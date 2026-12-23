import type { Letter } from './Letter';

export function sortNewestFirst(letters: Letter[]): Letter[] {
  return [...letters].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  );
}

export function countUnread(letters: Letter[]): number {
  return letters.filter(letter => letter.status === 'unread').length;
}
