import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { usePop } from '@/library/design/motion/usePop';
import { colors } from '@/library/design/theme/colors';

import { TOUR_LEVEL_NAMES } from '../../../domain/tour';

const DIAL_SIZE = 230;
const DIAL_CENTER = DIAL_SIZE / 2;
const RIM_RADIUS = 112;
const RIM_STROKE_WIDTH = 4;
const LEVEL_RADII = [106, 74, 47];
const OUT_LEVEL = 2;
const REEL_SIZE = 90;
const REEL_OFFSET = (DIAL_SIZE - REEL_SIZE) / 2;

interface ReelTrackProps {
  level: number;
  onPress: () => void;
}

export function ReelTrack({ level, onPress }: ReelTrackProps) {
  const popStyle = usePop(level !== 0);
  const fill = level === OUT_LEVEL ? colors.meaning.needsYou : colors.meaning.fine;

  return (
    <Animated.View style={popStyle}>
      <Pressable
        style={styles.dial}
        onPress={onPress}
        accessibilityRole="adjustable"
        accessibilityLabel="Coffee beans"
        accessibilityValue={{ text: TOUR_LEVEL_NAMES[level] }}
        accessibilityHint="Turns the reel to the next level"
      >
        <Svg width={DIAL_SIZE} height={DIAL_SIZE}>
          <Circle
            cx={DIAL_CENTER}
            cy={DIAL_CENTER}
            r={RIM_RADIUS}
            fill={colors.meaning.fineSoft}
            stroke={colors.meaning.fine}
            strokeWidth={RIM_STROKE_WIDTH}
          />
          <Circle cx={DIAL_CENTER} cy={DIAL_CENTER} r={LEVEL_RADII[level]} fill={fill} />
        </Svg>
        <View style={styles.reel}>
          <ReelLoader size={REEL_SIZE} spinning={false} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dial: {
    width: DIAL_SIZE,
    height: DIAL_SIZE,
  },
  reel: {
    position: 'absolute',
    left: REEL_OFFSET,
    top: REEL_OFFSET,
  },
});
