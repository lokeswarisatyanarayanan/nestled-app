import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Stack } from '@/library/design/components/foundation/Stack';

interface MoneyUnavailableProps {
  onTryAgain: () => void;
}

export function MoneyUnavailable({ onTryAgain }: MoneyUnavailableProps) {
  return (
    <Stack gap="nextToEachOther">
      <ErrorNote text="We could not load the money" />
      <NestledButton label="Try again" variant="outlined" onPress={onTryAgain} />
    </Stack>
  );
}
