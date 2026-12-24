import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Page } from '@/library/design/components/foundation/Page';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';

import { useWriteNoteScreen } from './useWriteNoteScreen';
import { TapeNote } from '../../components/TapeNote';

interface WriteNotePageProps {
  renderBelowNote?: (draft: string) => React.ReactNode;
}

function LettersLeft({ text }: { text: string }) {
  const surface = useSurface();

  return (
    <NestledText variant="body" color={surface.muted}>
      {text}
    </NestledText>
  );
}

export function WriteNoteScreen({ renderBelowNote }: WriteNotePageProps) {
  const screen = useWriteNoteScreen();

  return (
    <Page
      header={
        <ScreenHeader title="Write a note" back={{ label: 'Cancel', onPress: screen.cancel }} />
      }
      mainButton={<NestledButton label="Post it" onPress={screen.post} />}
    >
      <Stack gap="nextToEachOther">
        <TapeNote text={screen.draft} onChangeText={screen.setDraft} autoFocus />
        <LettersLeft text={screen.lettersLeft} />
      </Stack>
      {renderBelowNote?.(screen.draft)}
    </Page>
  );
}
