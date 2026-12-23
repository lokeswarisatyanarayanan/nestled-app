import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { DeckKeys } from '@/library/design/components/actions/DeckKeys';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { colors, surfaceColors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

import { CoinTrack } from './components/CoinTrack';
import { NoteTrack } from './components/NoteTrack';
import { ReelTrack } from './components/ReelTrack';
import { useTourScreen } from './useTourScreen';

const TAPE_WIDTH = 350;
const SIDE_PADDING = 20;
const STAGE_HEIGHT = 250;
const MESSAGE_HEIGHT = 52;

export function TourScreen() {
  const tour = useTourScreen();
  const { width } = useWindowDimensions();
  const tapeScale = Math.min(1, (width - SIDE_PADDING * 2) / TAPE_WIDTH);

  return (
    <Screen
      footer={
        <DeckKeys
          keys={[
            { label: 'Back', icon: 'back', tone: 'fine', onPress: tour.goBack },
            { label: tour.nextLabel, icon: 'next', tone: 'needsYou', onPress: tour.goNext },
          ]}
        />
      }
    >
      <View style={styles.topBar}>
        <NestledText variant="caption" color={surfaceColors.paper.muted}>
          {tour.trackLabel}
        </NestledText>
        <Pressable
          style={styles.skip}
          onPress={tour.skip}
          accessibilityRole="button"
          accessibilityLabel="Skip the tour"
        >
          <NestledText variant="bodyStrong" color={colors.meaning.needsYou}>
            Skip
          </NestledText>
        </Pressable>
      </View>
      <NestledText variant="titleMedium" accessibilityRole="header" style={styles.title}>
        {tour.title}
      </NestledText>
      <NestledText variant="body" color={surfaceColors.paper.muted} style={styles.hint}>
        {tour.hint}
      </NestledText>
      <View style={styles.stage}>
        {tour.track === 0 ? (
          <NoteTrack note={tour.note} scale={tapeScale} onPress={tour.writeNote} />
        ) : null}
        {tour.track === 1 ? <ReelTrack level={tour.level} onPress={tour.turnReel} /> : null}
        {tour.track === 2 ? (
          <CoinTrack isSplit={tour.coinIsSplit} onPress={tour.splitCoin} />
        ) : null}
      </View>
      <View style={styles.message} accessibilityLiveRegion="polite">
        <NestledText variant="bodyStrong" align="center">
          {tour.message}
        </NestledText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: layout.touchTarget.minimum,
  },
  skip: {
    minWidth: layout.touchTarget.minimum,
    minHeight: layout.touchTarget.minimum,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  title: {
    marginTop: spacing.large,
  },
  hint: {
    marginTop: spacing.small,
  },
  stage: {
    minHeight: STAGE_HEIGHT,
    marginTop: spacing.large,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    minHeight: MESSAGE_HEIGHT,
    marginTop: spacing.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
