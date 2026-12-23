import React from 'react';

import { ErrorNote } from './ErrorNote';
import { NestledButton } from '../actions/NestledButton';
import { Screen } from '../foundation/Screen';
import { Stack } from '../foundation/Stack';

interface CouldNotOpenScreenProps {
  onTryAgain: () => void;
}

export function CouldNotOpenScreen({ onTryAgain }: CouldNotOpenScreenProps) {
  return (
    <Screen scrolls={false}>
      <Stack gap="nextToEachOther">
        <ErrorNote text="Could not open the house. Check your signal and try again." />
        <NestledButton label="Try again" variant="outlined" onPress={onTryAgain} />
      </Stack>
    </Screen>
  );
}
