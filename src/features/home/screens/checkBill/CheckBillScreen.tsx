import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { TickRow } from '@/library/design/components/rows/TickRow';

import { useCheckBillScreen } from './useCheckBillScreen';

export function CheckBillScreen() {
  const check = useCheckBillScreen();

  return (
    <Sheet
      title="Check the bill"
      onLeave={check.cancel}
      hasTyped
      mainButton={<NestledButton label="Save the bill" onPress={check.save} />}
    >
      <NestledTextInput
        label="Where from"
        value={check.whereFrom}
        onChangeText={check.setWhereFrom}
        placeholder="Corner shop"
        maxLength={80}
      />
      <NestledTextInput
        label="What you paid"
        value={check.paidText}
        onChangeText={check.setPaidText}
        placeholder="₹"
        keyboardType="decimal-pad"
        errorMessage={check.paidError}
      />
      <ChipPicker groups={check.howBought} onToggle={check.chooseHowBought} />
      <Section title="Restock the kitchen">
        {check.things.map(thing => (
          <TickRow
            key={thing.name}
            title={thing.name}
            value={thing.quantity || undefined}
            checked={thing.isCounted}
            onToggle={thing.toggle}
          />
        ))}
      </Section>
      <Section title="Between you">
        <ListRow title="Split" value={check.splitValue} size="compact" onPress={check.openSplit} />
      </Section>
    </Sheet>
  );
}
