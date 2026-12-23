import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useSettingsScreen } from './useSettingsScreen';

export function SettingsScreen() {
  const settings = useSettingsScreen();

  return (
    <Screen
      header={
        <ScreenHeader title={settings.title} back={{ label: 'Home', onPress: settings.goBack }} />
      }
      footer={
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
      <ListRow
        title="Kitchen staples"
        subtitle="What the sweep walks through"
        size="tall"
        showsMore
        onPress={settings.openStaples}
      />
      <ListRow
        title="House code"
        subtitle={settings.inviteSubtitle}
        size="tall"
        showsMore
        onPress={settings.openInvite}
      />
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
    </Screen>
  );
}
