import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';

interface MoneyUnavailableProps {
  onTryAgain: () => void;
}

export function MoneyUnavailable({ onTryAgain }: MoneyUnavailableProps) {
  return (
    <>
      <ErrorNote text="We could not load the money" />
      <NestledButton label="Try again" variant="outlined" onPress={onTryAgain} />
    </>
  );
}
