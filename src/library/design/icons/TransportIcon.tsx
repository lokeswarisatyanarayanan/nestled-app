import React from 'react';

import Svg, { Path } from 'react-native-svg';

export type TransportIconName = 'back' | 'next' | 'play';

const SHAPES: Record<TransportIconName, { width: number; height: number; path: string }> = {
  back: { width: 18, height: 16, path: 'M9 1L1 8l8 7zM17 1L9 8l8 7z' },
  next: { width: 18, height: 16, path: 'M3 1l13 7-13 7z' },
  play: { width: 15, height: 17, path: 'M1 1l13 7.5L1 16z' },
};

interface TransportIconProps {
  name: TransportIconName;
  color: string;
}

export function TransportIcon({ name, color }: TransportIconProps) {
  const shape = SHAPES[name];

  return (
    <Svg width={shape.width} height={shape.height} viewBox={`0 0 ${shape.width} ${shape.height}`}>
      <Path d={shape.path} fill={color} />
    </Svg>
  );
}
