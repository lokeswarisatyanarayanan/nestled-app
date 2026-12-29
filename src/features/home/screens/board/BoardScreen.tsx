import React from 'react';

import { AddToListField } from '@/features/groceries';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Page } from '@/library/design/components/foundation/Page';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { SettleBox, SoloBox } from './components/BoardBoxes';
import { MoneySection, SetupSection, ShoppingSection } from './components/BoardList';
import { BoardNote } from './components/BoardNote';
import { HouseButton } from './components/HouseButton';
import { useBoardScreen, type Board } from './useBoardScreen';
import type { BoardSection } from '../../domain/homeRows';

const LOADING_SHAPES = [
  { width: '100%' as const, height: 54, borderRadius: 12 },
  { width: '100%' as const, height: 76, borderRadius: 12 },
  { width: 110, height: 20, borderRadius: 6 },
  { width: '100%' as const, height: 150, borderRadius: 12 },
  { width: '100%' as const, height: 110, borderRadius: 12 },
];

function BoardPart({ section, board }: { section: BoardSection; board: Board }) {
  if (section === 'solo') return <SoloBox solo={board.solo} />;
  if (section === 'settle') return <SettleBox settle={board.settle} />;
  if (section === 'note') return <BoardNote note={board.note} />;
  if (section === 'add') return <AddToListField label={board.addLabel} />;
  if (section === 'setup') return <SetupSection rows={board.setupRows} />;
  if (section === 'shopping') return <ShoppingSection board={board} />;
  return <MoneySection board={board} />;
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
    <Page
      header={
        <ScreenHeader
          title={board.title}
          titleSize="tab"
          subtitle={board.subtitle}
          accessory={
            <HouseButton
              faces={board.faces}
              onOpenHouse={board.openSettings}
              onLongPress={board.openDevelopmentPanel}
            />
          }
        />
      }
    >
      <BoardContent board={board} />
    </Page>
  );
}
