import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { surfaceColors } from '@/library/design/theme/colors';

import { useEditNoteScreen } from './useEditNoteScreen';
import { TapeNote } from '../../components/TapeNote';

export function EditNoteScreen() {
  const screen = useEditNoteScreen();

  return (
    <Screen
      header={
        <ScreenHeader title="Edit your note" back={{ label: 'Cancel', onPress: screen.cancel }} />
      }
      mainButton={
        <>
          <NestledButton label="Save changes" disabled={!screen.canChange} onPress={screen.save} />
          <NestledButton
            label="Delete this note"
            variant="danger"
            disabled={!screen.canChange}
            onPress={screen.deleteNote}
          />
        </>
      }
    >
      <Stack gap="nextToEachOther">
        <TapeNote text={screen.draft} onChangeText={screen.setDraft} autoFocus />
        <NestledText variant="body" color={surfaceColors.paper.muted}>
          {screen.lettersLeft}
        </NestledText>
      </Stack>
    </Screen>
  );
}
