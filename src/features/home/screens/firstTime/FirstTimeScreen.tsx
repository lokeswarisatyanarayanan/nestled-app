import React from 'react';

import { TapeNote } from '@/features/notes';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useFirstTimeScreen } from './useFirstTimeScreen';
import { HouseStats } from '../../components/HouseStats';

export function FirstTimeScreen() {
  const screen = useFirstTimeScreen();

  return (
    <Screen
      header={<ScreenHeader title="You are in" subtitle="Here is where things stand." />}
      footer={<NestledButton label="Go to the board" onPress={screen.goToBoard} />}
    >
      {screen.note ? <TapeNote text={screen.note.text} author={screen.noteAuthor} /> : null}
      <HouseStats stats={screen.stats} />
      <SectionHeading text="Good to know" />
      {screen.goodToKnow.map(row => (
        <ListRow key={row.title} title={row.title} subtitle={row.subtitle} size="compact" />
      ))}
    </Screen>
  );
}
