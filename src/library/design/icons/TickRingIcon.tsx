import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../theme/colors';
import { layout } from '../theme/constants';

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
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36">
      <Circle
        cx={18}
        cy={18}
        r={15.5}
        fill={checked ? ringColor : colors.transparent}
        stroke={ringColor}
        strokeWidth={2.5}
      />
      {checked ? (
        <Path
          d="M11.5 18.5l4.7 4.7L25 13.5"
          fill="none"
          stroke={tickColor}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </Svg>
  );
}
