import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useSettingsScreen } from './useSettingsScreen';

export function SettingsScreen() {
  const settings = useSettingsScreen();

  return (
    <Screen
      header={
        <ScreenHeader title="Your house" back={{ label: 'Back', onPress: settings.goBack }} />
      }
      mainButton={
        <>
          <NestledButton
            label="Sign out"
            variant="outlined"
            loading={settings.isSigningOut}
            onPress={settings.signOut}
          />
          <NestledButton
            label="Leave this house"
            variant="danger"
            onPress={settings.askToLeaveHouse}
          />
        </>
      }
    >
      <NestledTextInput
        label="House name"
        value={settings.houseName}
        onChangeText={settings.changeHouseName}
        onBlur={settings.saveName}
        onSubmitEditing={settings.saveName}
        isConfirmed={settings.nameIsSaved}
        autoCapitalize="words"
        returnKeyType="done"
        maxLength={24}
      />
      <ChipPicker groups={settings.budgetGroups} onToggle={settings.chooseBudget} />
      <Stack gap="none">
        <SectionHeading text="Who lives here" />
        {settings.people.map(({ key, ...person }) => (
          <ListRow key={key} {...person} />
        ))}
      </Stack>
    </Screen>
  );
}
