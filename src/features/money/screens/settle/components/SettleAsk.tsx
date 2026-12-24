import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { Stack } from '@/library/design/components/foundation/Stack';

import { Paragraph } from '../../../components/Paragraph';

interface SettleAskProps {
  boxTitle: string;
  amount: string;
  boxText: string;
  paragraph: string;
  buttonLabel: string;
  onStart: () => void;
  onCancel: () => void;
}

export function SettleAsk({
  boxTitle,
  amount,
  boxText,
  paragraph,
  buttonLabel,
  onStart,
  onCancel,
}: SettleAskProps) {
  return (
    <Sheet
      title="Settle up"
      onLeave={onCancel}
      mainButton={<NestledButton label={buttonLabel} onPress={onStart} />}
    >
      <Stack gap="nextToEachOther">
        <MessageBox title={boxTitle} number={amount} text={boxText} tone="soft" />
        <Paragraph text={paragraph} />
      </Stack>
    </Sheet>
  );
}
