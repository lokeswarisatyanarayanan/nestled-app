import React, { memo } from 'react';
import { View, Pressable } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { animation } from '@library/design/theme';

import type { Room, RoomType } from '../domain';
import type { RoomStateCounts } from '../domain';
import { useComponentStyles } from './styles';

interface Props {
  room: Room;
  itemCount: number;
  stateCounts: RoomStateCounts;
  onPress: (roomId: RoomType) => void;
}

// Render micro-dots for ambient state visualization
function StateDots({
  counts,
  styles,
  theme,
}: {
  counts: RoomStateCounts;
  styles: any;
  theme: any;
}) {
  const dots: Array<'confident' | 'low' | 'out'> = [];

  // Add dots in order: confident first, then low, then out (max 5 visible)
  for (let i = 0; i < Math.min(counts.confident, 5); i++) dots.push('confident');
  for (let i = 0; i < Math.min(counts.low, 5 - dots.length); i++) dots.push('low');
  for (let i = 0; i < Math.min(counts.out, 5 - dots.length); i++) dots.push('out');

  if (dots.length === 0) return null;

  const getColor = (state: 'confident' | 'low' | 'out') => {
    switch (state) {
      case 'confident':
        return theme.colors.palette.green500;
      case 'low':
        return theme.colors.palette.warning500;
      case 'out':
        return theme.colors.palette.neutral400;
    }
  };

  return (
    <View style={styles.dotsRow}>
      {dots.map((state, index) => (
        <View key={index} style={[styles.dot, { backgroundColor: getColor(state) }]} />
      ))}
    </View>
  );
}

export const RoomCard = memo(function RoomCard({ room, itemCount, stateCounts, onPress }: Props) {
  const { roomCard: styles, theme } = useComponentStyles();

  const needsAttention = stateCounts.low > 0 || stateCounts.out > 0;

  return (
    <Pressable
      onPress={() => onPress(room.id)}
      style={({ pressed }) => [
        styles.container,
        pressed && { transform: [{ scale: animation.scale.pressed }] },
      ]}
    >
      {/* Room icon - large and centered */}
      <View style={styles.iconArea}>
        <MaterialCommunityIcons
          name={room.icon as keyof typeof MaterialCommunityIcons.glyphMap}
          size={32}
          color={theme.colors.text.muted}
        />
      </View>

      {/* Room name - dominant */}
      <NestledText variant="body1" style={styles.name}>
        {room.name}
      </NestledText>

      {/* Micro-dots for ambient state */}
      <StateDots counts={stateCounts} styles={styles} theme={theme} />

      {/* Subtle item count */}
      <NestledText variant="caption" style={styles.count}>
        {itemCount} {itemCount === 1 ? 'item' : 'items'}
        {needsAttention && ` · ${stateCounts.low + stateCounts.out} need attention`}
      </NestledText>
    </Pressable>
  );
});
