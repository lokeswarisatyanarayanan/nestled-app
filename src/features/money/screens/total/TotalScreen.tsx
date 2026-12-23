import React from 'react';

import { ChromeKeypad } from '@/library/design/components/actions/ChromeKeypad';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useTotalScreen } from './useTotalScreen';
import { Paragraph } from '../../components/Paragraph';

export function TotalScreen() {
  const total = useTotalScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="What did it come to?"
          step="Step 2 of 2"
          back={{ label: 'Back', onPress: total.goBack }}
        />
      }
      footer={
        <>
          <NestledButton label={total.logLabel} onPress={total.logTotal} />
          <NestledButton label="Skip the money bit" variant="outlined" onPress={total.skipMoney} />
        </>
      }
    >
      <ChromeKeypad
        label="Total"
        displayText={total.displayText}
        placeholder="Type it off the receipt"
        showsPointKey
        onKeyPress={total.pressKey}
      />
      <Paragraph text={total.splitText} />
    </Screen>
  );
}
