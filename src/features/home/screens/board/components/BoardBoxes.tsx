import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';

import type { Board } from '../useBoardScreen';

export function SettleBox({ settle }: { settle: Board['settle'] }) {
  return (
    <MessageBox title={settle.title} tone="needsYou">
      <NestledButton label="Have a look" variant="light" size="medium" onPress={settle.open} />
    </MessageBox>
  );
}

export function SoloBox({ solo }: { solo: Board['solo'] }) {
  return (
    <MessageBox title="It is just you here" text={solo.text}>
      <NestledButton
        label="Send it again"
        variant="outlined"
        size="medium"
        onPress={solo.sendAgain}
      />
    </MessageBox>
  );
}
