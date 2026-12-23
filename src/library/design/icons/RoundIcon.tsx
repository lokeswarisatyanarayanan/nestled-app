import React from 'react';

import Svg, { Path } from 'react-native-svg';

export type RoundIconName = 'back' | 'forward' | 'cross';

const PATHS: Record<RoundIconName, string> = {
  back: 'M15 4.5L7.5 12l7.5 7.5',
  forward: 'M9 4.5l7.5 7.5L9 19.5',
  cross: 'M5.5 5.5l13 13M18.5 5.5l-13 13',
};

interface RoundIconProps {
  name: RoundIconName;
  color: string;
  size: number;
  strokeWidth: number;
}

export function RoundIcon({ name, color, size, strokeWidth }: RoundIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={PATHS[name]}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
