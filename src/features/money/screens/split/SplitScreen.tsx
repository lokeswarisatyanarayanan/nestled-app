import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';

import { useSplitScreen } from './useSplitScreen';

export function SplitScreen() {
  const split = useSplitScreen();

  return (
    <Sheet
      title="How is this split?"
      subtitle={split.subtitle}
      leaveWord="Back"
      onLeave={split.goBack}
      fillsThePage
      mainButton={<NestledButton label="Save the bill" onPress={split.saveBill} />}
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
      {split.partGroups.length > 0 ? (
        <ChipPicker groups={split.partGroups} onToggle={split.choosePart} />
      ) : null}
    </Sheet>
  );
}
