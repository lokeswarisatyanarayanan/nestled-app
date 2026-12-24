import React from 'react';

import { ChromeKeypad } from '@/library/design/components/actions/ChromeKeypad';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';

import { useBillScreen } from './useBillScreen';

export function BillScreen() {
  const bill = useBillScreen();

  return (
    <Sheet
      title="Type a bill"
      onLeave={bill.cancel}
      hasTyped={bill.hasTyped}
      fillsThePage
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
    </Sheet>
  );
}
