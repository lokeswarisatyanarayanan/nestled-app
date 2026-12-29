import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../theme/colors';

export function ErrorBadgeIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20">
      <Circle cx={10} cy={10} r={9} fill={colors.meaning.needsYou} />
      <Path
        d="M10 5v6M10 14.4v.2"
        stroke={colors.meaning.onNeedsYou}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}
