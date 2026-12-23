import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { BoardNote } from './components/BoardNote';
import { BoardNotices } from './components/BoardNotices';
import { EarlierRows } from './components/EarlierRows';
import { HomeHeaderAccessory } from './components/HomeHeaderAccessory';
import { useBoardScreen } from './useBoardScreen';
import { HouseStats } from '../../components/HouseStats';

const LOADING_SHAPES = [
  { width: 150, height: 28, borderRadius: 14 },
  { width: '100%' as const, height: 222, borderRadius: 12 },
  { width: '100%' as const, height: 52, borderRadius: 8 },
  { width: '100%' as const, height: 84, borderRadius: 8 },
  { width: '100%' as const, height: 58, borderRadius: 8 },
];

function BoardContent({ board }: { board: ReturnType<typeof useBoardScreen> }) {
  if (board.hasFailed) {
    return (
      <>
        <ErrorNote text="We could not open the house" />
        <NestledButton label="Try again" variant="outlined" onPress={board.tryAgain} />
      </>
    );
  }

  if (board.isLoading) {
    return <ChromeSkeletonList shapes={LOADING_SHAPES} />;
  }

  return (
    <>
      <BoardNotices notices={board.notices} />
      <BoardNote
        note={board.note}
        author={board.noteAuthor}
        actions={board.noteActions}
        isAlone={board.isAlone}
      />
      <HouseStats stats={board.stats} />
      <EarlierRows rows={board.earlierRows} />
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
          title={board.title}
          titleSize="large"
          onTitleLongPress={board.openDevelopmentPanel}
          accessory={
            <HomeHeaderAccessory
              faces={board.faces}
              newsCount={board.newsCount}
              onOpenNotifications={board.openNotifications}
              onOpenSettings={board.openSettings}
            />
          }
        />
      }
      footer={<NestledButton label="Write a note" onPress={board.writeNote} />}
    >
      <BoardContent board={board} />
    </Screen>
  );
}
