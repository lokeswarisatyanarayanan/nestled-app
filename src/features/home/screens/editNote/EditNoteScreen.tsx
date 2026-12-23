import React from 'react';
import { StyleSheet } from 'react-native';

import { TapeNote } from '@/features/notes';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { surfaceColors } from '@/library/design/theme/colors';
import { spacing } from '@/library/design/theme/spacing';

import { useEditNoteScreen } from './useEditNoteScreen';

export function EditNoteScreen() {
  const screen = useEditNoteScreen();

  return (
    <Screen
      header={
        <ScreenHeader title="Edit your note" back={{ label: 'Cancel', onPress: screen.cancel }} />
      }
      footer={
        <>
          <NestledButton label="Save changes" onPress={screen.save} />
          <NestledButton label="Delete this note" variant="danger" onPress={screen.deleteNote} />
        </>
      }
    >
      <TapeNote text={screen.draft} onChangeText={screen.setDraft} autoFocus />
      <NestledText variant="note" color={surfaceColors.paper.muted} style={styles.paragraph}>
        {screen.lettersLeft}
      </NestledText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
