import React from 'react';

import { ChromeKeypad } from '@/library/design/components/actions/ChromeKeypad';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useBillScreen } from './useBillScreen';

export function BillScreen() {
  const bill = useBillScreen();

  return (
    <Sheet
      title="Type a bill"
      leaveWord="Back"
      onLeave={bill.goBack}
      hasTyped={bill.hasTyped}
      fillsThePage
      mainButton={<NestledButton label="Save the bill" onPress={bill.save} />}
    >
      <ChromeKeypad
        label="Amount"
        displayText={bill.displayText}
        placeholder="How much"
        errorMessage={bill.amountError}
        showsPointKey
        onKeyPress={bill.pressKey}
      />
      <NestledTextInput
        label="What for"
        value={bill.title}
        onChangeText={bill.setTitle}
        placeholder="Internet, August"
        errorMessage={bill.titleError}
        maxLength={80}
      />
      <Section title="Between you">
        <ListRow title="Split" value={bill.splitValue} size="compact" onPress={bill.openSplit} />
        {bill.openPart ? (
          <ListRow
            title="Part of the month"
            value={bill.partValue}
            size="compact"
            onPress={bill.openPart}
          />
        ) : null}
      </Section>
    </Sheet>
  );
}
