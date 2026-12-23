import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Stack } from '@/library/design/components/foundation/Stack';

interface ListCouldNotLoadProps {
  children: React.ReactNode;
  onTryAgain: () => void;
}

export function ListCouldNotLoad({ children, onTryAgain }: ListCouldNotLoadProps) {
  return (
    <Stack gap="nextToEachOther">
      <Stack gap="together">
        {children}
        <ErrorNote text="Could not load the list. Check your signal. You can still add something." />
      </Stack>
      <NestledButton label="Try again" variant="outlined" size="medium" onPress={onTryAgain} />
    </Stack>
  );
}
