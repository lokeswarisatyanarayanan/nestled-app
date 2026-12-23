import React from 'react';

import { TapeNote } from '@/features/notes';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useFirstTimeScreen } from './useFirstTimeScreen';

export function FirstTimeScreen() {
  const screen = useFirstTimeScreen();

  return (
    <Screen
      header={<ScreenHeader title="You are in" subtitle={screen.subtitle} />}
      mainButton={
        <>
          <NestledButton label="Add the first thing" onPress={screen.addTheFirstThing} />
          <NestledButton
            label="Look around"
            variant="outlined"
            size="medium"
            onPress={screen.lookAround}
          />
        </>
      }
    >
      <Stack gap="nextToEachOther">
        {screen.note ? <TapeNote text={screen.note.text} speaking={screen.noteSpeaking} /> : null}
        <NestledText variant="body">{screen.advice}</NestledText>
      </Stack>
    </Screen>
  );
}
