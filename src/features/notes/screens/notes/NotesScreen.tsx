import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';

import { EarlierNotes } from './components/EarlierNotes';
import { useNotesScreen } from './useNotesScreen';
import { TapeNote } from '../../components/TapeNote';

const LOADING_SHAPES = [
  { width: 180, height: 28, borderRadius: 14 },
  { width: '100%' as const, height: 222, borderRadius: 12 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
];

export interface NoteOffer {
  label: string;
  onPress: () => void;
}

interface NotesScreenProps {
  offer?: NoteOffer | null;
}

function NotesContent({
  notes,
  offer,
}: NotesScreenProps & { notes: ReturnType<typeof useNotesScreen> }) {
  const surface = useSurface();

  if (notes.hasFailed) {
    return (
      <Stack gap="nextToEachOther">
        <ErrorNote text="We could not open the notes" />
        <NestledButton label="Try again" variant="outlined" onPress={notes.tryAgain} />
      </Stack>
    );
  }

  if (notes.isLoading) {
    return <ChromeSkeletonList shapes={LOADING_SHAPES} />;
  }

  if (!notes.newest) {
    return (
      <Stack gap="nextToEachOther">
        <TapeNote text="" onPress={notes.writeNote} pressLabel="Write the first note" />
        <NestledText variant="body" color={surface.muted}>
          {notes.emptyLine}
        </NestledText>
      </Stack>
    );
  }

  return (
    <>
      <TapeNote
        text={notes.newest.text}
        speaking={notes.newestSpeaking}
        author={notes.newestAuthor}
        authorAction={notes.newestAction}
      />
      {offer ? (
        <NestledButton
          label={offer.label}
          variant="outlined"
          size="medium"
          onPress={offer.onPress}
        />
      ) : null}
      <EarlierNotes rows={notes.earlier} onOpen={notes.openNote} />
    </>
  );
}

export function NotesScreen({ offer = null }: NotesScreenProps) {
  const notes = useNotesScreen();

  return (
    <Screen
      hasTabBarBelow
      contentStartsWith="note"
      header={<ScreenHeader screenName="Notes" />}
      mainButton={<NestledButton label="Write a note" onPress={notes.writeNote} />}
    >
      <NotesContent notes={notes} offer={offer} />
    </Screen>
  );
}
