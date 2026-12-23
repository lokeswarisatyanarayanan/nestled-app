import React from 'react';
import { StyleSheet } from 'react-native';

import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { spacing } from '@/library/design/theme/spacing';

import { CodeStrip } from './components/CodeStrip';
import { useInviteScreen } from './useInviteScreen';

export function InviteScreen() {
  const invite = useInviteScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={invite.isFull ? 'You are both in' : 'Nestled is no use alone'}
          subtitle={
            invite.isFull
              ? `${invite.otherName ?? 'The other person'} has joined. A house holds two people, so the code is not needed now.`
              : 'Send this to the person you live with. It works until they join.'
          }
          step={invite.isSettingUp ? 'Step 1 of 3' : undefined}
          back={invite.isSettingUp ? undefined : { label: 'Back', onPress: invite.goBack }}
        />
      }
      footer={
        invite.isSettingUp ? (
          <NestledButton label="Next, set up the kitchen" onPress={invite.setUpKitchen} />
        ) : null
      }
    >
      <CodeStrip code={invite.code} />
      {invite.isFull ? null : (
        <>
          <ButtonRow>
            <NestledButton label="Send the code" size="medium" onPress={invite.sendCode} />
            <NestledButton
              label="Copy code"
              variant="outlined"
              size="medium"
              onPress={invite.copyCode}
            />
          </ButtonRow>
          <NestledButton
            label="Make a new code"
            variant="danger"
            loading={invite.isMakingNewCode}
            style={styles.spaced}
            onPress={invite.makeNewCode}
          />
          <NestledText variant="note" align="center" style={styles.spaced}>
            Were you sent a code instead?
          </NestledText>
          <NestledButton
            label="Join their house with a code"
            variant="link"
            onPress={invite.joinAnotherHouse}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  spaced: {
    marginTop: spacing.small,
  },
});
