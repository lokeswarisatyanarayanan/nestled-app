import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { HeaderButton } from '@/library/design/components/navigation/HeaderButton';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { SettleBox, SoloBox } from './components/BoardBoxes';
import { BoardList } from './components/BoardList';
import { BoardNote } from './components/BoardNote';
import { HouseButton } from './components/HouseButton';
import { useBoardScreen, type Board } from './useBoardScreen';
import type { BoardSection } from '../../domain/homeRows';

const LOADING_SHAPES = [
  { width: 150, height: 28, borderRadius: 14 },
  { width: '100%' as const, height: 222, borderRadius: 12 },
  { width: '100%' as const, height: 72, borderRadius: 8 },
  { width: '100%' as const, height: 60, borderRadius: 8 },
  { width: '100%' as const, height: 60, borderRadius: 8 },
];

function BoardPart({ section, board }: { section: BoardSection; board: Board }) {
  if (section === 'solo') return <SoloBox solo={board.solo} />;
  if (section === 'settle') return <SettleBox settle={board.settle} />;
  if (section === 'note') return <BoardNote note={board.note} />;
  return <BoardList addLabel={board.addLabel} rows={board.rows} />;
}

function BoardContent({ board }: { board: Board }) {
  if (board.hasFailed) {
    return (
      <Stack gap="nextToEachOther">
        <ErrorNote text="We could not open the house" />
        <NestledButton label="Try again" variant="outlined" onPress={board.tryAgain} />
      </Stack>
    );
  }

  if (board.isLoading) {
    return <ChromeSkeletonList shapes={LOADING_SHAPES} />;
  }

  return (
    <>
      {board.sections.map(section => (
        <BoardPart key={section} section={section} board={board} />
      ))}
    </>
  );
}

export function BoardScreen() {
  const board = useBoardScreen();

  return (
    <Screen
      hasTabBarBelow
      header={
        <ScreenHeader
          screenName="Home"
          leading={
            <HouseButton
              houseName={board.houseName}
              faces={board.faces}
              onOpenHouse={board.openSettings}
              onLongPress={board.openDevelopmentPanel}
            />
          }
          accessory={<HeaderButton label="Write a note" onPress={board.note.writeNote} />}
        />
      }
    >
      <BoardContent board={board} />
    </Screen>
  );
}
