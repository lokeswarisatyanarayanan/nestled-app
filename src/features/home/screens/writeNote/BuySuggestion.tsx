import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';

import { useBuySuggestion } from './useBuySuggestion';

export function BuySuggestion({ draft }: { draft: string }) {
  const suggestion = useBuySuggestion(draft);

  if (!suggestion.item) return null;

  return (
    <MessageBox title="Sounds like something to buy" text={suggestion.question} tone="soft">
      <NestledButton label="Yes, mark it out" size="medium" onPress={suggestion.markOut} />
      <NestledButton
        label="Just a note"
        variant="outlined"
        size="medium"
        onPress={suggestion.justANote}
      />
    </MessageBox>
  );
}
