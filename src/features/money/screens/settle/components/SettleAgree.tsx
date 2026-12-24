import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import type { FaceTone } from '@/library/design/components/foundation/Face';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { Stack } from '@/library/design/components/foundation/Stack';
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
    <Sheet
      title="Settle up"
      leaveWord="Not yet"
      onLeave={onBack}
      fillsThePage
      mainButton={<NestledButton label={buttonLabel} onPress={onAgree} />}
    >
      <MessageBox title={boxTitle} number={amount} text={boxText} tone="soft" />
      <Stack gap="nextToEachOther">
        <Section title="What is in it">
          {rows.map(({ key, ...row }) => (
            <ListRow key={key} {...row} showsMore />
          ))}
        </Section>
        <Paragraph text="Tap a line if a number looks wrong." />
      </Stack>
    </Sheet>
  );
}
