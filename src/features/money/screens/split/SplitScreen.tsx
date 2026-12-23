import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useSplitScreen } from './useSplitScreen';

export function SplitScreen() {
  const split = useSplitScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="How is this split?"
          subtitle={split.subtitle}
          back={{ label: 'Back', onPress: split.goBack }}
        />
      }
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
    </Screen>
  );
}
