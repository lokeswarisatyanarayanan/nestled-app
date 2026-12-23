import React from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Stack } from '@/library/design/components/foundation/Stack';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { useSurface } from '@/library/design/surface/useSurface';

interface CostFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  line: string;
}

export function CostField({ value, onChangeText, line }: CostFieldProps) {
  const surface = useSurface();

  return (
    <Stack gap="together">
      <NestledTextInput
        label="What did it cost? (optional)"
        value={value === '' ? '' : `₹${value}`}
        onChangeText={onChangeText}
        placeholder="₹ from the bill"
        keyboardType="decimal-pad"
        returnKeyType="done"
      />
      <NestledText variant="body" color={surface.muted}>
        {line}
      </NestledText>
    </Stack>
  );
}
