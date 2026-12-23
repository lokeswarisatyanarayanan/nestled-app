import React from 'react';
import { View, Pressable } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { InventoryItem, Room } from '../domain';
import { InventoryItemRow } from './InventoryItemRow';
import { useComponentStyles } from './styles';

interface Props {
  room: Room;
  items: InventoryItem[];
  onBack: () => void;
  onTapItem: (itemId: string) => void;
  onLongPressItem: (item: InventoryItem) => void;
}

export function RoomSection({ room, items, onBack, onTapItem, onLongPressItem }: Props) {
  const { roomSection: styles, theme } = useComponentStyles();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconWrapper}>
            <MaterialCommunityIcons
              name={room.icon as keyof typeof MaterialCommunityIcons.glyphMap}
              size={18}
              color={theme.colors.icon.active}
            />
          </View>
          <NestledText variant="h3" style={styles.title}>
            {room.name}
          </NestledText>
        </View>

        <Pressable
          onPress={onBack}
          hitSlop={layout.hitSlop.small}
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? layout.opacity.pressed : 1 },
          ]}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={20}
            color={theme.colors.button.primary}
          />
          <NestledText variant="body2" style={styles.backText}>
            Rooms
          </NestledText>
        </Pressable>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="package-variant"
            size={48}
            color={theme.colors.text.placeholder}
          />
          <NestledText variant="body2" style={styles.emptyText}>
            No items in {room.name.toLowerCase()}
          </NestledText>
        </View>
      ) : (
        <View style={styles.itemsList}>
          {items.map((item, index) => (
            <InventoryItemRow
              key={item.id}
              item={item}
              onTap={() => onTapItem(item.id)}
              onLongPress={() => onLongPressItem(item)}
              isLast={index === items.length - 1}
            />
          ))}
        </View>
      )}
    </View>
  );
}
