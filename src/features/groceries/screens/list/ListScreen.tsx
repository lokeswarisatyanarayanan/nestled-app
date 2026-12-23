import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { ListCouldNotLoad } from './components/ListCouldNotLoad';
import { ListGate } from './components/ListGate';
import { ListRows } from './components/ListRows';
import { useListScreen } from './useListScreen';

const LOADING_SHAPES = [
  { width: 220, height: 40, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
];

export function ListScreen() {
  const list = useListScreen();

  if (list.isLoading) {
    return (
      <Screen hasTabBarBelow>
        <ChromeSkeletonList shapes={LOADING_SHAPES} />
      </Screen>
    );
  }

  if (list.hasFailed) {
    return (
      <Screen hasTabBarBelow header={<ScreenHeader title="The list" />}>
        <ListCouldNotLoad onTryAgain={list.tryAgain} onAddOneThing={list.addOneThing} />
      </Screen>
    );
  }

  if (list.isEmpty) {
    return (
      <Screen
        hasTabBarBelow
        header={<ScreenHeader title={list.title} subtitle="Nothing on it since the last shop." />}
        footer={
          <NestledButton label="Just add one thing" variant="outlined" onPress={list.addOneThing} />
        }
      >
        <ListGate invitation={list.sweepInvitation} onStartSweep={list.startSweep} />
      </Screen>
    );
  }

  return (
    <Screen
      hasTabBarBelow
      header={
        <ScreenHeader
          title={list.title}
          action={{ label: 'Send on WhatsApp', onPress: list.sendList }}
        />
      }
      footer={<NestledButton label={list.shopLabel} onPress={list.goToShop} />}
    >
      <ListRows rows={list.rows} onAddOneThing={list.addOneThing} onSweepAgain={list.startSweep} />
    </Screen>
  );
}
