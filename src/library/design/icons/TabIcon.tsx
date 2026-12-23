import React from 'react';

import Svg, { Path } from 'react-native-svg';

import { colors } from '../theme/colors';
import { layout } from '../theme/constants';

export type TabIconName = 'home' | 'list' | 'notes' | 'money';

const OUTLINES: Record<TabIconName, string> = {
  home: 'M14 3L25 12.5V22.5a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 3 22.5V12.5zM12.7 17.5a3.2 3.2 0 1 1-6.4 0a3.2 3.2 0 1 1 6.4 0zM21.7 17.5a3.2 3.2 0 1 1-6.4 0a3.2 3.2 0 1 1 6.4 0z',
  list: 'M3 12h22l-3 12.5H6zM8 12C8 1 20 1 20 12M10.7 16v5M14 16v5M17.3 16v5',
  notes:
    'M4.5 6h19a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-19a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM11.2 13a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0zM22 13a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0zM8.5 22l1.5-4h8l1.5 4',
  money:
    'M25 14a11 11 0 1 1-22 0a11 11 0 1 1 22 0zM10 8.5h8M10 12h8M10 8.5h2.3c4.6 0 4.6 7 0 7H10l5.8 5.3',
};

const FILLS: Record<TabIconName, string> = {
  home: 'M14 3L25 12.5V22.5a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 3 22.5V12.5z',
  list: 'M3 12h22l-3 12.5H6z',
  notes: 'M4.5 6h19a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-19a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
  money: 'M25 14a11 11 0 1 1-22 0a11 11 0 1 1 22 0z',
};

interface TabIconProps {
  name: TabIconName;
  color: string;
  selected: boolean;
}

export function TabIcon({ name, color, selected }: TabIconProps) {
  const size = layout.newTabBar.iconSize;

  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path d={FILLS[name]} fill={selected ? colors.meaning.selectedFill : colors.transparent} />
      <Path
        d={OUTLINES[name]}
        fill="none"
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
