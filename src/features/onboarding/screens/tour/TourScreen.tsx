import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { DeckKeys } from '@/library/design/components/actions/DeckKeys';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { surfaceColors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';

import { CoinTrack } from './components/CoinTrack';
import { NoteTrack } from './components/NoteTrack';
import { ReelTrack } from './components/ReelTrack';
import { useTourScreen } from './useTourScreen';

const STAGE_HEIGHT = 320;

export function TourScreen() {
  const tour = useTourScreen();

  return (
    <Screen
      mainButton={
        <DeckKeys
          keys={[
            { label: 'Back', icon: 'back', tone: 'fine', onPress: tour.goBack },
            { label: tour.nextLabel, icon: 'next', tone: 'needsYou', onPress: tour.goNext },
          ]}
        />
      }
    >
      <Stack>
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
            <NestledText variant="link" style={styles.underlined}>
              Skip
            </NestledText>
          </Pressable>
        </View>
        <View style={styles.heading}>
          <NestledText variant="titleMedium" accessibilityRole="header">
            {tour.title}
          </NestledText>
          <NestledText variant="body" color={surfaceColors.paper.muted}>
            {tour.hint}
          </NestledText>
        </View>
      </Stack>
      <View style={styles.stage}>
        {tour.track === 0 ? <NoteTrack note={tour.note} onPress={tour.writeNote} /> : null}
        {tour.track === 1 ? (
          <ReelTrack level={tour.level} onTurn={tour.turnReel} onChangeLevel={tour.setLevel} />
        ) : null}
        {tour.track === 2 ? (
          <CoinTrack isSplit={tour.coinIsSplit} onPress={tour.splitCoin} />
        ) : null}
      </View>
      <View style={styles.message} accessibilityLiveRegion="polite">
        <NestledText variant={tour.messageIsLarge ? 'boxTitle' : 'rowValue'} align="center">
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
  underlined: {
    textDecorationLine: 'underline',
  },
  heading: {
    gap: layout.titleToSubtitle,
  },
  stage: {
    minHeight: STAGE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    minHeight: layout.message.height,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
