import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';

import { useSplitScreen } from './useSplitScreen';

export function SplitScreen() {
  const split = useSplitScreen();

  return (
    <Sheet
      title="Split"
      leaveWord="Back"
      onLeave={split.done}
      fillsThePage
      mainButton={<NestledButton label="Done" onPress={split.done} />}
    >
      <ChoiceList
        label="How is this split"
        choices={split.choices}
        selectedKey={split.choice}
        onSelect={split.chooseSplit}
      />
      {split.showsAnotherAmount ? (
        <NestledTextInput
          label={split.anotherAmountLabel}
          value={split.anotherAmount}
          onChangeText={split.setAnotherAmount}
          placeholder="0"
          keyboardType="decimal-pad"
        />
      ) : null}
    </Sheet>
  );
}
