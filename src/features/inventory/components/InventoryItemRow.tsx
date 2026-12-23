import React, { memo } from 'react';
import { View, Pressable } from 'react-native';

import { Image } from 'expo-image';

import { NestledText } from '@components/Core/NestledText';
import { animation } from '@library/design/theme';

import type { InventoryItem } from '../domain';
import { ROOMS } from '../domain';
import { useComponentStyles } from './styles';

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

interface Props {
  item: InventoryItem;
  onTap: () => void;
  onLongPress: () => void;
  isLast?: boolean;
  showRoom?: boolean;
}

function formatLastBought(date?: Date): string {
  if (!date) return '';

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'today';
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}

export const InventoryItemRow = memo(function InventoryItemRow({
  item,
  onTap,
  onLongPress,
  isLast = false,
  showRoom = false,
}: Props) {
  const { inventoryItem: styles, theme } = useComponentStyles();

  const stateStyle =
    item.state === 'confident'
      ? styles.stateConfident
      : item.state === 'low'
        ? styles.stateLow
        : styles.stateOut;

  const lastBoughtText = formatLastBought(item.lastBoughtAt);
  const roomName = showRoom ? ROOMS.find(r => r.id === item.room)?.name : null;

  return (
    <Pressable
      onPress={onTap}
      onLongPress={onLongPress}
      delayLongPress={400}
      style={({ pressed }) => [
        styles.container,
        !isLast && styles.containerWithBorder,
        pressed && { opacity: animation.scale.pressed },
      ]}
    >
      {/* Icon with reduced visual weight */}
      <View style={styles.iconWrapper}>
        <Image
          source={{ uri: item.iconUrl }}
          style={styles.icon}
          placeholder={{ blurhash: BLURHASH }}
          contentFit="contain"
          transition={200}
          cachePolicy="memory-disk"
        />
      </View>

      {/* Content - name is dominant */}
      <View style={styles.content}>
        <NestledText variant="body1" style={styles.name} numberOfLines={1}>
          {item.name}
        </NestledText>

        {/* Whisper metadata */}
        {(roomName || lastBoughtText) && (
          <NestledText variant="caption" style={styles.meta} numberOfLines={1}>
            {roomName && <>{roomName}</>}
            {roomName && lastBoughtText && ' · '}
            {lastBoughtText}
          </NestledText>
        )}
      </View>

      {/* State indicator with halo - anchored and subtle */}
      <View style={styles.stateWrapper}>
        <View style={[styles.stateHalo, stateStyle]} />
        <View style={[styles.stateIndicator, stateStyle]} />
      </View>
    </Pressable>
  );
});
