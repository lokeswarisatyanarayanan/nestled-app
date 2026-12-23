import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

interface MessageMarkIconProps {
  kind: 'tick' | 'cross';
  size: number;
  circleColor: string;
  markColor: string;
}

const PATHS = {
  tick: 'M10.5 18.5l5 5L25.5 13',
  cross: 'M12 12l12 12M24 12L12 24',
};

export function MessageMarkIcon({ kind, size, circleColor, markColor }: MessageMarkIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36">
      <Circle cx={18} cy={18} r={18} fill={circleColor} />
      <Path
        d={PATHS[kind]}
        fill="none"
        stroke={markColor}
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
