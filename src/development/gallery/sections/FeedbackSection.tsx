import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { HouseLoader } from '@/library/design/components/feedback/HouseLoader';
import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { showToast } from '@/library/design/components/feedback/showToast';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import type { GallerySectionProps } from '../galleryTypes';

const SKELETON_SHAPES = [
  { width: '70%' as const, height: 22 },
  { width: '100%' as const, height: 56 },
  { width: '100%' as const, height: 56 },
];

const HOUSE_LOADER_SIZE = 140;
const doNothing = () => undefined;

export function FeedbackSection({ componentState }: GallerySectionProps) {
  const surface = useSurface();

  return (
    <>
      <View style={styles.row}>
        <ReelLoader accessibilityLabel="Loading" />
        <ReelLoader size={44} spinning={componentState !== 'disabled'} />
      </View>
      <HouseLoader message="Opening the house" size={HOUSE_LOADER_SIZE} />
      <ChromeSkeletonList shapes={SKELETON_SHAPES} />
      {componentState === 'error' ? <ErrorNote text="We could not load your list" /> : null}
      <NestledButton
        label="Show a toast"
        variant="outlined"
        size="medium"
        onPress={() => showToast.success({ title: 'Milk is on the list', surface: surface.name })}
      />
      <NestledButton
        label="Show a toast with undo"
        variant="outlined"
        size="medium"
        onPress={() =>
          showToast.info({ title: 'Took milk off', onUndo: doNothing, surface: surface.name })
        }
      />
      <NestledButton
        label="Show an error toast"
        variant="outlined"
        size="medium"
        onPress={() =>
          showToast.error({ title: 'That did not save. Try again.', surface: surface.name })
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.large,
  },
});
