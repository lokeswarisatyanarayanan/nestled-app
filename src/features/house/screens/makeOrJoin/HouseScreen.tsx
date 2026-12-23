import React from 'react';
import { StyleSheet } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { CodeField } from '@/library/design/components/inputs/CodeField';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import { useHouseScreen } from './useHouseScreen';

function AdminNote() {
  const surface = useSurface();

  return (
    <NestledText variant="note" color={surface.muted} style={styles.spaced}>
      Nobody is the admin. Whoever joins can do everything the first person can.
    </NestledText>
  );
}

export function HouseScreen() {
  const house = useHouseScreen();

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
        <>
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
            style={styles.spaced}
            onPress={house.createHouse}
          />
        </>
      ) : null}
      <SectionHeading text="Yes, I have a code" />
      <CodeField
        label="The code you were sent"
        value={house.code}
        onChangeText={house.changeCode}
        length={house.codeLength}
        allowedCharacters={house.codeCharacters}
        errorMessage={house.codeError}
      />
      {house.codeError ? null : <AdminNote />}
      <NestledButton
        label="Find the house"
        variant="outlined"
        disabled={!house.isReady}
        style={styles.spaced}
        onPress={house.findHouse}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  spaced: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
