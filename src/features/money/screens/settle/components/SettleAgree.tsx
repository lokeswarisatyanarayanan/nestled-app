import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import type { FaceTone } from '@/library/design/components/foundation/Face';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { Paragraph } from '../../../components/Paragraph';

interface SettleAgreeRow {
  key: string;
  title: string;
  subtitle: string;
  value: string;
  face?: { initial: string; tone: FaceTone };
  onPress: () => void;
}

interface SettleAgreeProps {
  boxTitle: string;
  boxText: string;
  buttonLabel: string;
  amount: string;
  rows: SettleAgreeRow[];
  onAgree: () => void;
  onBack: () => void;
}

export function SettleAgree({
  boxTitle,
  boxText,
  buttonLabel,
  amount,
  rows,
  onAgree,
  onBack,
}: SettleAgreeProps) {
  return (
    <Screen
      header={<ScreenHeader title="Settle up" back={{ label: 'Not yet', onPress: onBack }} />}
      mainButton={<NestledButton label={buttonLabel} onPress={onAgree} />}
    >
      <MessageBox title={boxTitle} number={amount} text={boxText} tone="soft" />
      <Stack gap="nextToEachOther">
        <Stack gap="none">
          <SectionHeading text="What is in it" />
          {rows.map(({ key, ...row }) => (
            <ListRow key={key} {...row} showsMore />
          ))}
        </Stack>
        <Paragraph text="Tap a line if a number looks wrong." />
      </Stack>
    </Screen>
  );
}
