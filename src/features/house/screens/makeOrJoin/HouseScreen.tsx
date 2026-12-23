import React from 'react';

import { Redirect } from 'expo-router';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { Stack } from '@/library/design/components/foundation/Stack';
import { CodeField } from '@/library/design/components/inputs/CodeField';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';

import { useHouseScreen } from './useHouseScreen';

function CodeNote() {
  const surface = useSurface();

  return (
    <NestledText variant="note" color={surface.muted}>
      Letters and numbers, six in all.
    </NestledText>
  );
}

export function HouseScreen() {
  const house = useHouseScreen();

  if (house.isAlreadyHome) {
    return <Redirect href={house.homeRoute} />;
  }

  if (house.isFinding) {
    return <HouseLoaderScreen message={house.findingMessage} />;
  }

  return (
    <Screen
      header={
        <ScreenHeader
          title="Is there already a house?"
          back={{ label: 'Back', onPress: house.goBack }}
        />
      }
    >
      {house.canCreateHouse ? (
        <Stack gap="nextToEachOther">
          <SectionHeading text="No, start one" />
          <NestledTextInput
            label="Name it"
            value={house.houseName}
            onChangeText={house.changeHouseName}
            placeholder="Ours"
            autoCapitalize="words"
            maxLength={24}
          />
          <NestledButton
            label="Create the house"
            loading={house.isCreating}
            disabled={!house.isReady}
            onPress={house.createHouse}
          />
        </Stack>
      ) : null}
      <Stack gap="nextToEachOther">
        <SectionHeading text="Yes, I have a code" />
        <Stack>
          <CodeField
            label="The code you were sent"
            value={house.code}
            onChangeText={house.changeCode}
            length={house.codeLength}
            allowedCharacters={house.codeCharacters}
            errorMessage={house.codeError}
          />
          {house.codeError ? null : <CodeNote />}
        </Stack>
        <NestledButton
          label="Find the house"
          variant="outlined"
          disabled={!house.isReady}
          onPress={house.findHouse}
        />
      </Stack>
    </Screen>
  );
}
