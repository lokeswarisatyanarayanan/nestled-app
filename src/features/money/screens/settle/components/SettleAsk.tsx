import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { Paragraph } from '../../../components/Paragraph';

interface SettleAskProps {
  title: string;
  boxTitle: string;
  amount: string;
  boxText: string;
  paragraph: string;
  buttonLabel: string;
  onAsk: () => void;
  onCancel: () => void;
}

export function SettleAsk({
  title,
  boxTitle,
  amount,
  boxText,
  paragraph,
  buttonLabel,
  onAsk,
  onCancel,
}: SettleAskProps) {
  return (
    <Screen
      header={<ScreenHeader title={title} back={{ label: 'Cancel', onPress: onCancel }} />}
      mainButton={<NestledButton label={buttonLabel} onPress={onAsk} />}
    >
      <Stack gap="nextToEachOther">
        <MessageBox title={boxTitle} number={amount} text={boxText} tone="soft" />
        <Paragraph text={paragraph} />
      </Stack>
    </Screen>
  );
}
