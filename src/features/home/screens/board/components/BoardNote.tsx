import React from 'react';

import { NoteCard } from '@/library/design/components/boxes/NoteCard';

import type { Board } from '../useBoardScreen';

export function BoardNote({ note }: { note: Board['note'] }) {
  return (
    <NoteCard
      title={note.title}
      text={note.text}
      by={note.by}
      openLabel={note.openLabel}
      onOpen={note.onOpen}
      word={note.word}
      wordLabel={note.wordLabel}
      onWord={note.onWord}
    />
  );
}
