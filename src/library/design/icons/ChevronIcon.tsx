import React from 'react';

import Svg, { Path } from 'react-native-svg';

interface ChevronIconProps {
  direction: 'back' | 'more';
  color: string;
}

export function ChevronIcon({ direction, color }: ChevronIconProps) {
  if (direction === 'back') {
    return (
      <Svg width={12} height={18} viewBox="0 0 12 18">
        <Path
          d="M9.5 2L2.5 9l7 7"
          fill="none"
          stroke={color}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  return (
    <Svg width={9} height={16} viewBox="0 0 9 16">
      <Path
        d="M1.5 2l6 6-6 6"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
