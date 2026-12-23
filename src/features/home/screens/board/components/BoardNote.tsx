import React from 'react';

import { TapeNote } from '@/features/notes';

import type { Board } from '../useBoardScreen';

export function BoardNote({ note }: { note: Board['note'] }) {
  return (
    <TapeNote
      text={note.text}
      speaking={note.speaking}
      showsBand={note.showsBand}
      onPress={note.openTape}
      pressLabel={note.tapeLabel}
    />
  );
}
