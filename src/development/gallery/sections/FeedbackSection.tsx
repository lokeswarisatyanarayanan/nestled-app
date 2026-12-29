import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { HouseLoader } from '@/library/design/components/feedback/HouseLoader';
import { showMessage } from '@/library/design/components/feedback/messageStore';
import { MessageStrip } from '@/library/design/components/feedback/MessageStrip';
import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { NestledText } from '@/library/design/components/foundation/NestledText';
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
  return (
    <>
      <View style={styles.row}>
        <ReelLoader accessibilityLabel="Loading" />
        <ReelLoader size={44} spinning={componentState !== 'disabled'} />
      </View>
      <HouseLoader message="Opening the house" size={HOUSE_LOADER_SIZE} />
      <ChromeSkeletonList shapes={SKELETON_SHAPES} />
      {componentState === 'error' ? <ErrorNote text="We could not load your list" /> : null}
      <NestledText variant="heading">Messages</NestledText>
      <MessageStrip text="Curd is on the list" onUndo={doNothing} />
      <MessageStrip text="Milk is on the list" />
      <MessageStrip text="That did not save. Try again." tone="failed" />
      <NestledButton
        label="Show a message with undo"
        variant="outlined"
        size="medium"
        onPress={() => showMessage({ text: 'Took milk off', onUndo: doNothing })}
      />
      <NestledButton
        label="Show a failed message"
        variant="outlined"
        size="medium"
        onPress={() => showMessage({ text: 'That did not save. Try again.', tone: 'failed' })}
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
