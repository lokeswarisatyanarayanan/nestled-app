import React from 'react';
import { View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';

import { useKitchenScreen } from './useKitchenScreen';
import { AtHomeRow } from '../../components/AtHomeRow';

const ROW_SHAPE = { width: '100%' as const, height: layout.row.kitchen, borderRadius: radius.box };
const LOADING_SHAPES = [ROW_SHAPE, ROW_SHAPE, ROW_SHAPE];

export function KitchenScreen() {
  const kitchen = useKitchenScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Running out?"
          subtitle="Tap it and it goes on the list."
          back={{ label: 'Back', onPress: kitchen.goBack }}
        />
      }
      contentStartsWith="rows"
      mainButton={<NestledButton label="Done" onPress={kitchen.goBack} />}
    >
      {kitchen.isLoading ? (
        <ChromeSkeletonList shapes={LOADING_SHAPES} accessibilityLabel="Loading the kitchen" />
      ) : null}
      {kitchen.hasFailed ? (
        <Stack gap="nextToEachOther">
          <ErrorNote text="Could not load the kitchen. Check your signal." />
          <NestledButton
            label="Try again"
            variant="outlined"
            size="medium"
            onPress={kitchen.tryAgain}
          />
        </Stack>
      ) : null}
      {!kitchen.isLoading && !kitchen.hasFailed && kitchen.isEmpty ? (
        <NestledText variant="body">
          Nothing here yet. Things show up once you buy them.
        </NestledText>
      ) : null}
      {kitchen.rows.length > 0 ? (
        <View>
          {kitchen.rows.map(row => (
            <AtHomeRow
              key={row.id}
              label={row.name}
              itemName={row.name}
              level={row.level}
              onChange={row.setLevel}
            />
          ))}
        </View>
      ) : null}
    </Screen>
  );
}
