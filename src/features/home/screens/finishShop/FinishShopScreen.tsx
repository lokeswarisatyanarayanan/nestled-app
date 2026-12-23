import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { surfaceColors } from '@/library/design/theme/colors';

import { CostField } from './components/CostField';
import { useFinishShopScreen } from './useFinishShopScreen';

const LOADING_SHAPES = [
  { width: '100%' as const, height: 28, borderRadius: 14 },
  { width: '100%' as const, height: 66, borderRadius: 8 },
];

export function FinishShopScreen() {
  const screen = useFinishShopScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={screen.title}
          count={screen.boughtCount}
          back={{ label: 'Shop', onPress: screen.goBack }}
        />
      }
      mainButton={<NestledButton label="Finish shop" onPress={screen.finish} />}
    >
      {screen.isLoading ? (
        <ChromeSkeletonList shapes={LOADING_SHAPES} />
      ) : (
        <>
          <NestledText variant="body" color={surfaceColors.paper.muted}>
            {screen.stayingLine}
          </NestledText>
          <CostField value={screen.cost} onChangeText={screen.setCost} line={screen.costLine} />
        </>
      )}
    </Screen>
  );
}
