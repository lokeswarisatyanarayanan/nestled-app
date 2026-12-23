import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useSkippedScreen } from './useSkippedScreen';
import { Paragraph } from '../../components/Paragraph';

export function SkippedScreen() {
  const skipped = useSkippedScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Trip logged, no total"
          back={{ label: 'Add the total after all', onPress: skipped.addTotalAfterAll }}
        />
      }
      footer={<NestledButton label="Done" onPress={skipped.finish} />}
    >
      <MessageBox title={skipped.boxTitle} text={skipped.boxText} tone="soft" />
      <Paragraph text="Nothing changes in who owes what." />
    </Screen>
  );
}
