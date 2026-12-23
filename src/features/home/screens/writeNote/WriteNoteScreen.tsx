import React from 'react';
import { StyleSheet } from 'react-native';

import { TapeNote } from '@/features/notes';
import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import { useWriteNoteScreen } from './useWriteNoteScreen';

function LettersLeft({ text }: { text: string }) {
  const surface = useSurface();

  return (
    <NestledText variant="note" color={surface.muted} style={styles.paragraph}>
      {text}
    </NestledText>
  );
}

export function WriteNoteScreen() {
  const screen = useWriteNoteScreen();

  return (
    <Screen
      header={
        <ScreenHeader title="Write a note" back={{ label: 'Cancel', onPress: screen.cancel }} />
      }
      footer={<NestledButton label={screen.postLabel} onPress={screen.post} />}
    >
      <TapeNote text={screen.draft} onChangeText={screen.setDraft} autoFocus />
      <LettersLeft text={screen.lettersLeft} />
      {screen.mentionedItem ? (
        <MessageBox
          tone="soft"
          title="Sounds like something to buy"
          text={`Mark ${screen.mentionedItem.toLowerCase()} as out in the kitchen?`}
        >
          <ButtonRow wraps>
            <NestledButton label="Yes, mark it out" size="medium" onPress={screen.markItOut} />
            <NestledButton
              label="Just a note"
              variant="outlined"
              size="medium"
              onPress={screen.keepAsNote}
            />
          </ButtonRow>
        </MessageBox>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
