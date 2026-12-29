import React from 'react';

import Svg, { Path } from 'react-native-svg';

interface BackspaceIconProps {
  color: string;
}

export function BackspaceIcon({ color }: BackspaceIconProps) {
  return (
    <Svg width={28} height={20} viewBox="0 0 28 20">
      <Path
        d="M9 1.5h16.5v17H9L1.5 10zM13.5 6.5l7 7M20.5 6.5l-7 7"
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
