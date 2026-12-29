import React from 'react';

import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useSettingsScreen } from './useSettingsScreen';

export function SettingsScreen() {
  const settings = useSettingsScreen();

  return (
    <Page
      header={
        <ScreenHeader title="Your house" back={{ label: 'Back', onPress: settings.goBack }} />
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
      <Section title="Who lives here">
        {settings.people.map(({ key, ...person }) => (
          <ListRow key={key} {...person} />
        ))}
      </Section>
      <Section title="Money">
        <ListRow {...settings.month} />
      </Section>
      <Section title="This phone">
        {settings.switches.map(({ key, ...row }) => (
          <ListRow key={key} sound="key" {...row} />
        ))}
      </Section>
      <Section title="Leaving">
        <ListRow title="Sign out" onPress={settings.signOut} />
        <ListRow title="Leave this house" onPress={settings.askToLeaveHouse} />
      </Section>
    </Page>
  );
}
