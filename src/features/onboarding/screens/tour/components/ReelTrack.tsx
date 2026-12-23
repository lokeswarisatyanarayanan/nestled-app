import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { LevelButtons } from '@/library/design/components/inputs/LevelButtons';
import { usePop } from '@/library/design/motion/usePop';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';

import { nameOfLevel, TOUR_ITEM_NAME, type TourLevel } from '../../../domain/tour';

const DIAL_SIZE = 230;
const DIAL_CENTER = DIAL_SIZE / 2;
const RIM_RADIUS = 112;
const RIM_STROKE_WIDTH = 2;
const PLENTY_RADIUS = 106;
const LEVEL_RADII = { low: 74, out: 47 };
const REEL_SIZE = 90;
const REEL_OFFSET = (DIAL_SIZE - REEL_SIZE) / 2;

interface ReelTrackProps {
  level: TourLevel;
  onTurn: () => void;
  onChangeLevel: (level: TourLevel) => void;
}

export function ReelTrack({ level, onTurn, onChangeLevel }: ReelTrackProps) {
  const popStyle = usePop(level !== null);

  return (
    <View style={styles.track}>
      <Animated.View style={popStyle}>
        <Pressable
          style={styles.dial}
          onPress={onTurn}
          accessibilityRole="adjustable"
          accessibilityLabel={TOUR_ITEM_NAME}
          accessibilityValue={{ text: nameOfLevel(level) }}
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
            <Circle
              cx={DIAL_CENTER}
              cy={DIAL_CENTER}
              r={level ? LEVEL_RADII[level] : PLENTY_RADIUS}
              fill={level === 'out' ? colors.meaning.needsYou : colors.meaning.fine}
            />
          </Svg>
          <View style={styles.reel}>
            <ReelLoader size={REEL_SIZE} spinning={false} />
          </View>
        </Pressable>
      </Animated.View>
      <LevelButtons itemName={TOUR_ITEM_NAME} value={level} onChange={onChangeLevel} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    alignItems: 'center',
    gap: layout.gap.nextToEachOther,
  },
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
