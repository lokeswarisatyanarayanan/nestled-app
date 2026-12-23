import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';

interface ListGateProps {
  invitation: string;
  onStartSweep: () => void;
}

export function ListGate({ invitation, onStartSweep }: ListGateProps) {
  return (
    <MessageBox tone="ink" title="Walk the kitchen with me" text={invitation}>
      <NestledButton label="Start the sweep" variant="light" size="medium" onPress={onStartSweep} />
    </MessageBox>
  );
}
