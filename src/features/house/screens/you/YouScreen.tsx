import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useYouScreen } from './useYouScreen';

export function YouScreen() {
  const you = useYouScreen();

  return (
    <Sheet
      title="You"
      onLeave={you.cancel}
      hasTyped={you.hasTyped}
      mainButton={
        <>
          <NestledButton label="Save" onPress={you.save} />
          <NestledButton
            label="Delete my account"
            variant="danger"
            loading={you.isDeleting}
            onPress={you.askToDelete}
          />
        </>
      }
    >
      <NestledTextInput
        label="Your name"
        value={you.name}
        onChangeText={you.setName}
        autoCapitalize="words"
        maxLength={you.longestName}
      />
      <NestledText variant="body">{you.email}</NestledText>
      <Section title="Security">
        <ListRow title="Change password" size="compact" onPress={you.changePassword} />
      </Section>
    </Sheet>
  );
}
