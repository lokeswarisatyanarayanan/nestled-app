import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { Stack } from '@/library/design/components/foundation/Stack';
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
    <Sheet
      title="Write a note"
      onLeave={screen.cancel}
      hasTyped={screen.draft.trim() !== ''}
      fillsThePage
      mainButton={<NestledButton label="Post it" onPress={screen.post} />}
    >
      <Stack gap="nextToEachOther">
        <TapeNote text={screen.draft} onChangeText={screen.setDraft} autoFocus />
        <LettersLeft text={screen.lettersLeft} />
      </Stack>
      {renderBelowNote?.(screen.draft)}
    </Sheet>
  );
}
