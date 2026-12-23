import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { animation, layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';
import { spacing } from '@/library/design/theme/spacing';
import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

const COIN_IMAGE = require('@assets/objects/coin.png');

const BOX = layout.settledBox;
const [PADDING_TOP, PADDING_RIGHT, PADDING_BOTTOM, PADDING_LEFT] = BOX.padding;

interface SettledBoxProps {
  title: string;
  text: string;
  lands?: boolean;
}

function landTogether(): void {
  haptics.success();
  sounds.coin();
}

function SlidingCoin({ from, progress }: { from: number; progress: { value: number } }) {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: from * (1 - progress.value) },
      { rotate: `${animation.settledCoins.turnDegrees * (1 - progress.value)}deg` },
    ],
  }));

  return <Animated.Image source={COIN_IMAGE} style={[styles.coin, animatedStyle]} />;
}

export function SettledBox({ title, text, lands = false }: SettledBoxProps) {
  const reducedMotion = useReducedMotion();
  const slides = lands && !reducedMotion;
  const progress = useSharedValue(slides ? 0 : 1);

  useEffect(() => {
    if (!lands) return undefined;
    const landTimer = setTimeout(landTogether, slides ? animation.duration.coins : 0);
    if (slides) {
      progress.value = withTiming(1, {
        duration: animation.duration.coins,
        easing: Easing.out(Easing.cubic),
      });
    }
    return () => clearTimeout(landTimer);
  }, [lands, slides, progress]);

  return (
    <View style={styles.box}>
      <NestledText variant="boxTitle">{title}</NestledText>
      <NestledText variant="note" style={styles.text}>
        {text}
      </NestledText>
      <View style={styles.coins} pointerEvents="none">
        {slides ? (
          <>
            <SlidingCoin from={-animation.settledCoins.from} progress={progress} />
            <SlidingCoin from={animation.settledCoins.from} progress={progress} />
          </>
        ) : (
          <Image source={COIN_IMAGE} style={styles.coin} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: BOX.background,
    borderWidth: BOX.border,
    borderColor: colors.meaning.fine,
    borderBottomWidth: BOX.borderBottom,
    borderBottomColor: BOX.borderBottomColor,
    borderRadius: radius.medium,
    paddingTop: PADDING_TOP,
    paddingRight: PADDING_RIGHT,
    paddingBottom: PADDING_BOTTOM,
    paddingLeft: PADDING_LEFT,
    overflow: 'hidden',
  },
  text: {
    marginTop: spacing.xsmall + 1,
  },
  coins: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: BOX.coinRight,
    width: BOX.coin,
    justifyContent: 'center',
  },
  coin: {
    position: 'absolute',
    width: BOX.coin,
    height: BOX.coin,
  },
});
