import React from 'react';

import { ChromeKeypad } from '@/library/design/components/actions/ChromeKeypad';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useBillScreen } from './useBillScreen';

export function BillScreen() {
  const bill = useBillScreen();

  return (
    <Screen
      header={<ScreenHeader title="Log a bill" back={{ label: 'Cancel', onPress: bill.cancel }} />}
      mainButton={<NestledButton label="Next, split it" onPress={bill.goToSplit} />}
    >
      <NestledTextInput
        label="What for"
        value={bill.title}
        onChangeText={bill.setTitle}
        placeholder="Internet, August"
        errorMessage={bill.titleError}
        maxLength={80}
      />
      <ChromeKeypad
        label="Amount"
        displayText={bill.displayText}
        placeholder="How much"
        errorMessage={bill.amountError}
        showsPointKey
        onKeyPress={bill.pressKey}
      />
    </Screen>
  );
}
