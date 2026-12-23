import React from 'react';

import { NotesScreen } from '@/features/notes';

import { useNotesTabScreen } from './useNotesTabScreen';

export function NotesTabScreen() {
  const { offer } = useNotesTabScreen();

  return <NotesScreen offer={offer} />;
}
