import React from 'react';

import { WriteNoteScreen } from '@/features/notes';

import { BuySuggestion } from './BuySuggestion';

function renderBuySuggestion(draft: string) {
  return <BuySuggestion draft={draft} />;
}

export function WriteNoteWithSuggestionScreen() {
  return <WriteNoteScreen renderBelowNote={renderBuySuggestion} />;
}
