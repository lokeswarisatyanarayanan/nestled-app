import React from 'react';

import Svg, { Path } from 'react-native-svg';

interface PlusIconProps {
  color: string;
  size?: number;
  minus?: boolean;
}

export function PlusIcon({ color, size = 26, minus = false }: PlusIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22">
      <Path
        d={minus ? 'M3 11h16' : 'M11 3v16M3 11h16'}
        fill="none"
        stroke={color}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}
