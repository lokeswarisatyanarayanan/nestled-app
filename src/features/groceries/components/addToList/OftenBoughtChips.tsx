import React from 'react';

import { ChipButtons } from '@/library/design/components/inputs/ChipButtons';

interface OftenBoughtChipsProps {
  names: string[];
  onAdd: (name: string) => void;
}

export function OftenBoughtChips({ names, onAdd }: OftenBoughtChipsProps) {
  return (
    <ChipButtons
      title="You often buy"
      showsPlus
      chips={names.map(name => ({
        key: name,
        label: name,
        accessibilityLabel: `Add ${name}`,
        onPress: () => onAdd(name),
      }))}
    />
  );
}
