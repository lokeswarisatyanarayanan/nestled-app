import React from 'react';

import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';

interface ListCouldNotLoadProps {
  onTryAgain: () => void;
  onAddOneThing: () => void;
}

export function ListCouldNotLoad({ onTryAgain, onAddOneThing }: ListCouldNotLoadProps) {
  return (
    <>
      <ErrorNote text="Could not load the list. Check your signal. You can still add something." />
      <ButtonRow>
        <NestledButton label="Try again" variant="outlined" size="medium" onPress={onTryAgain} />
        <NestledButton
          label="Add one thing"
          variant="outlined"
          size="medium"
          onPress={onAddOneThing}
        />
      </ButtonRow>
    </>
  );
}
