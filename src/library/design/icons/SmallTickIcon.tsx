import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

interface SmallTickIconProps {
  color: string;
}

export function SmallTickIcon({ color }: SmallTickIconProps) {
  return (
    <Svg width={14} height={12} viewBox="0 0 14 12">
      <Path
        d="M1.5 6l3.7 3.7L12.5 2"
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

interface ConfirmedIconProps {
  fillColor: string;
  tickColor: string;
}

export function ConfirmedIcon({ fillColor, tickColor }: ConfirmedIconProps) {
  return (
    <Svg width={22} height={22} viewBox="0 0 22 22">
      <Circle cx={11} cy={11} r={10} fill={fillColor} />
      <Path
        d="M6.5 11.3l3 3 6-6.3"
        fill="none"
        stroke={tickColor}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
