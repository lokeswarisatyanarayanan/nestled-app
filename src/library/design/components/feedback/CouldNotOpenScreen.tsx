import React from 'react';

import { ErrorNote } from './ErrorNote';
import { NestledButton } from '../actions/NestledButton';
import { Page } from '../foundation/Page';
import { Stack } from '../foundation/Stack';

interface CouldNotOpenPageProps {
  onTryAgain: () => void;
}

export function CouldNotOpenScreen({ onTryAgain }: CouldNotOpenPageProps) {
  return (
    <Page scrolls={false}>
      <Stack gap="nextToEachOther">
        <ErrorNote text="Could not open the house. Check your signal and try again." />
        <NestledButton label="Try again" variant="outlined" onPress={onTryAgain} />
      </Stack>
    </Page>
  );
}
