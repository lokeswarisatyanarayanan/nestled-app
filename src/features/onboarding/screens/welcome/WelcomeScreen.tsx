import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { PaperBackground } from '@/library/design/components/foundation/PaperBackground';
import { Stack } from '@/library/design/components/foundation/Stack';
import { TransportIcon } from '@/library/design/icons/TransportIcon';
import { SurfaceProvider } from '@/library/design/surface/SurfaceProvider';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';

import { useWelcomeScreen } from './useWelcomeScreen';

const FRAME_IMAGE = require('@assets/objects/frame.png');

const HOUSE_STANDS_INTO_BLOCK = 32;
const NAME_AND_TAGLINE_HEIGHT = 190;
const FRAME_SIZE = 320;
const REEL_SIZE = 92;
const REEL_TOP = 159;
const LEFT_REEL_LEFT = 58;
const RIGHT_REEL_LEFT = 170;
const SIDE_PADDING = 24;
const TOP_GAP = 18;
const BOTTOM_GAP = 10;

export function WelcomeScreen() {
  const welcome = useWelcomeScreen();
  const insets = useSafeAreaInsets();
  const blockTop = (layout.redBand.welcomeStartsAt / layout.redBand.designHeight) * welcome.height;
  const roomForHouse = blockTop - insets.top - TOP_GAP - NAME_AND_TAGLINE_HEIGHT;
  const frameScale = Math.max(
    0.5,
    Math.min(1, (welcome.width - SIDE_PADDING * 2) / FRAME_SIZE, roomForHouse / FRAME_SIZE),
  );
  const frameSize = FRAME_SIZE * frameScale;
  const frameTop = blockTop + HOUSE_STANDS_INTO_BLOCK * frameScale - frameSize;

  return (
    <PaperBackground>
      <StatusBar style="dark" />
      <View style={[styles.block, { top: blockTop }]} />
      <View
        style={[
          styles.house,
          {
            top: frameTop,
            left: (welcome.width - frameSize) / 2,
            width: frameSize,
            height: frameSize,
          },
        ]}
        accessible
        accessibilityRole="image"
        accessibilityLabel="Nestled logo, a chrome house with two tape reels inside"
      >
        <View style={[styles.frame, styles.scaledFrame, { transform: [{ scale: frameScale }] }]}>
          <Image source={FRAME_IMAGE} style={styles.frame} />
          <View style={[styles.reel, { left: LEFT_REEL_LEFT }]}>
            <ReelLoader size={REEL_SIZE} />
          </View>
          <View style={[styles.reel, { left: RIGHT_REEL_LEFT }]}>
            <ReelLoader size={REEL_SIZE} />
          </View>
        </View>
      </View>
      <View
        style={[
          styles.content,
          { paddingTop: insets.top + TOP_GAP, paddingBottom: insets.bottom + BOTTOM_GAP },
        ]}
      >
        <View style={styles.name}>
          <NestledText variant="wordmark" numberOfLines={1} adjustsFontSizeToFit>
            Nestled
          </NestledText>
          <NestledText variant="tagline">One house, two phones.</NestledText>
        </View>
        <View style={styles.stage} />
        <SurfaceProvider surface="ink">
          <Stack>
            <NestledButton
              label="Press play"
              isMainButton
              leftIcon={<TransportIcon name="play" color={colors.meaning.needsYou} />}
              onPress={welcome.pressPlay}
            />
            <Pressable
              style={styles.textButton}
              onPress={welcome.begin}
              accessibilityRole="button"
              accessibilityLabel="I have an account or a code"
            >
              <NestledText variant="bodyStrong" color={colors.meaning.onNeedsYou}>
                I have an account or a code
              </NestledText>
            </Pressable>
          </Stack>
        </SurfaceProvider>
      </View>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: SIDE_PADDING,
  },
  name: {
    gap: layout.titleToSubtitle,
  },
  stage: {
    flex: 1,
    minHeight: 0,
  },
  block: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.meaning.needsYou,
  },
  house: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaledFrame: {
    position: 'absolute',
  },
  frame: {
    width: FRAME_SIZE,
    height: FRAME_SIZE,
  },
  reel: {
    position: 'absolute',
    top: REEL_TOP,
  },
  textButton: {
    minHeight: layout.touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
