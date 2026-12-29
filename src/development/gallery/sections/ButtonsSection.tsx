import React from 'react';

import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import {
  NestledButton,
  type ButtonVariant,
} from '@/library/design/components/actions/NestledButton';

import type { GallerySectionProps } from '../galleryTypes';

const VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: 'solid', label: 'I am going to the shop' },
  { variant: 'outlined', label: 'Add one thing' },
  { variant: 'attention', label: 'Yes, mark it out' },
  { variant: 'danger', label: 'Take it off the list' },
  { variant: 'light', label: 'Send the code' },
  { variant: 'link', label: 'Forgot your password?' },
];

const doNothing = () => undefined;

export function ButtonsSection({ componentState }: GallerySectionProps) {
  return (
    <>
      {VARIANTS.map(({ variant, label }) => (
        <NestledButton
          key={variant}
          label={label}
          variant={variant}
          loading={componentState === 'loading'}
          disabled={componentState === 'disabled'}
          onPress={doNothing}
        />
      ))}
      <ButtonRow>
        <NestledButton label="Not yet" variant="outlined" size="medium" onPress={doNothing} />
        <NestledButton label="Yes" size="medium" onPress={doNothing} />
      </ButtonRow>
      <NestledButton label="Small" size="small" fullWidth={false} onPress={doNothing} />
    </>
  );
}
