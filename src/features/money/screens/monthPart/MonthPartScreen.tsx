import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useMonthPartScreen } from './useMonthPartScreen';
import { Paragraph } from '../../components/Paragraph';

export function MonthPartScreen() {
  const part = useMonthPartScreen();

  return (
    <Screen
      header={<ScreenHeader title={part.title} back={{ label: 'Back', onPress: part.goBack }} />}
      mainButton={
        <>
          <NestledButton label="Done" onPress={part.done} />
          {part.canRemove ? (
            <NestledButton label="Remove it" variant="danger" onPress={part.remove} />
          ) : null}
        </>
      }
    >
      <NestledTextInput
        label="What is it"
        value={part.name}
        onChangeText={part.changeName}
        placeholder="School, petrol, anything"
        autoCapitalize="sentences"
        maxLength={part.longestName}
      />
      <NestledTextInput
        label="Each month"
        value={part.amount}
        onChangeText={part.changeAmount}
        placeholder="₹"
        keyboardType="number-pad"
        returnKeyType="done"
      />
      <ChipPicker groups={part.whoGroups} onToggle={part.chooseWho} />
      <Paragraph text="So nobody has to ask. Bills are still split how you like." />
    </Screen>
  );
}
