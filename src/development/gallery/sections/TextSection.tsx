import React from 'react';

import { NestledText, type TextVariant } from '@/library/design/components/foundation/NestledText';
import { formatMoney } from '@/library/money/formatMoney';

const SAMPLES: { variant: TextVariant; text: string }[] = [
  { variant: 'wordmark', text: 'Nestled' },
  { variant: 'titleLarge', text: 'The list' },
  { variant: 'titleMedium', text: 'Back to plenty at home?' },
  { variant: 'title', text: 'Add one thing' },
  { variant: 'boxTitle', text: 'This month' },
  { variant: 'bodyStrong', text: 'Coffee beans' },
  { variant: 'body', text: 'Dev added this an hour ago.' },
  { variant: 'label', text: 'House code' },
  { variant: 'statNumber', text: formatMoney(12345600) },
  { variant: 'rowValue', text: formatMoney(184050) },
  { variant: 'note', text: 'Do not forget the rice.' },
  { variant: 'noteStrong', text: 'Dev' },
  { variant: 'codeStrip', text: 'TAPE47' },
  { variant: 'caption', text: 'Text gets larger with the phone setting' },
];

export function TextSection() {
  return (
    <>
      {SAMPLES.map(sample => (
        <NestledText key={sample.variant} variant={sample.variant}>
          {sample.text}
        </NestledText>
      ))}
    </>
  );
}
