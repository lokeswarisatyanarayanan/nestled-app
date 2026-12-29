import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Page } from '@/library/design/components/foundation/Page';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ChipButtons } from '@/library/design/components/inputs/ChipButtons';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { useSurface } from '@/library/design/surface/useSurface';

import { EarlierNotes } from './components/EarlierNotes';
import { useNotesScreen, type NoteOffer } from './useNotesScreen';
import { TapeNote } from '../../components/TapeNote';

const LOADING_SHAPES = [
  { width: 180, height: 28, borderRadius: 14 },
  { width: '100%' as const, height: 222, borderRadius: 12 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
];

interface NotesPageProps {
  offer?: NoteOffer | null;
}

function NotesContent({ notes }: { notes: ReturnType<typeof useNotesScreen> }) {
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
      <ChipButtons title="Quick reply" chips={notes.replies} />
      <EarlierNotes rows={notes.earlier} onOpen={notes.openNote} />
    </>
  );
}

export function NotesScreen({ offer = null }: NotesPageProps) {
  const notes = useNotesScreen(offer);

  return (
    <Page
      contentStartsWith="section"
      header={<ScreenHeader title="Notes" titleSize="tab" />}
      mainButton={<NestledButton label="Write a note" onPress={notes.writeNote} />}
    >
      <NotesContent notes={notes} />
    </Page>
  );
}
