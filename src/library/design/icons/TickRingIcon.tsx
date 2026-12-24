import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../theme/colors';
import { animation, layout } from '../theme/constants';

interface TickRingIconProps {
  checked: boolean;
  ringColor: string;
  tickColor: string;
  size?: number;
}

export function TickRingIcon({
  checked,
  ringColor,
  tickColor,
  size = layout.tick.list,
}: TickRingIconProps) {
  const reducedMotion = useReducedMotion();
  const drawn = useSharedValue(checked ? 1 : 0);

  useEffect(() => {
    drawn.value = withTiming(checked ? 1 : 0, {
      duration: reducedMotion || !checked ? 0 : animation.duration.tickDraw,
    });
  }, [checked, drawn, reducedMotion]);

  const drawStyle = useAnimatedStyle(() => ({ width: drawn.value * size }));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 36 36">
        <Circle
          cx={18}
          cy={18}
          r={16}
          fill={checked ? ringColor : colors.transparent}
          stroke={ringColor}
          strokeWidth={2}
        />
      </Svg>
      {checked ? (
        <Animated.View style={[styles.tick, { height: size }, drawStyle]}>
          <Svg width={size} height={size} viewBox="0 0 36 36">
            <Path
              d="M11.5 18.5l4.7 4.7L25 13.5"
              fill="none"
              stroke={tickColor}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tick: {
    position: 'absolute',
    top: 0,
    left: 0,
    overflow: 'hidden',
  },
});
