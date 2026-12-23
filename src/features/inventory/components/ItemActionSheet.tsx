import React, { useState } from 'react';
import { View, Pressable, Modal } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { InventoryItem, RoomType, ItemRhythm } from '../domain';
import { ROOMS } from '../domain';
import { useComponentStyles } from './styles';

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

const RHYTHMS: { value: ItemRhythm; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'occasionally', label: 'Occasionally' },
];

interface Props {
  visible: boolean;
  item: InventoryItem | null;
  onClose: () => void;
  onMoveToRoom: (itemId: string, room: RoomType) => void;
  onSetRhythm: (itemId: string, rhythm: ItemRhythm) => void;
  onHide: (itemId: string) => void;
}

export function ItemActionSheet({
  visible,
  item,
  onClose,
  onMoveToRoom,
  onSetRhythm,
  onHide,
}: Props) {
  const { actionSheet: styles, theme } = useComponentStyles();
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [selectedRhythm, setSelectedRhythm] = useState<ItemRhythm | null>(null);

  if (!item) return null;

  const handleRoomSelect = (room: RoomType) => {
    setSelectedRoom(room);
    onMoveToRoom(item.id, room);
    onClose();
  };

  const handleRhythmSelect = (rhythm: ItemRhythm) => {
    setSelectedRhythm(rhythm);
    onSetRhythm(item.id, rhythm);
  };

  const handleHide = () => {
    onHide(item.id);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <Image
              source={{ uri: item.iconUrl }}
              style={styles.itemIcon}
              placeholder={{ blurhash: BLURHASH }}
              contentFit="contain"
              transition={200}
            />
            <View style={styles.itemInfo}>
              <NestledText variant="h3" style={styles.itemName}>
                {item.name}
              </NestledText>
              <NestledText variant="caption" style={styles.itemMeta}>
                Currently in {ROOMS.find(r => r.id === item.room)?.name}
              </NestledText>
            </View>
          </View>

          <View style={styles.section}>
            <NestledText variant="caption" style={styles.sectionLabel}>
              Move to room
            </NestledText>
            <View style={styles.optionsRow}>
              {ROOMS.map(room => (
                <Pressable
                  key={room.id}
                  onPress={() => handleRoomSelect(room.id)}
                  style={({ pressed }) => [
                    styles.optionChip,
                    (selectedRoom === room.id || item.room === room.id) &&
                      styles.optionChipSelected,
                    { opacity: pressed ? layout.opacity.pressed : 1 },
                  ]}
                >
                  <NestledText
                    variant="caption"
                    style={[
                      styles.optionText,
                      (selectedRoom === room.id || item.room === room.id) &&
                        styles.optionTextSelected,
                    ]}
                  >
                    {room.name}
                  </NestledText>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <NestledText variant="caption" style={styles.sectionLabel}>
              Usual rhythm
            </NestledText>
            <View style={styles.optionsRow}>
              {RHYTHMS.map(rhythm => (
                <Pressable
                  key={rhythm.value}
                  onPress={() => handleRhythmSelect(rhythm.value)}
                  style={({ pressed }) => [
                    styles.optionChip,
                    (selectedRhythm === rhythm.value || item.rhythm === rhythm.value) &&
                      styles.optionChipSelected,
                    { opacity: pressed ? layout.opacity.pressed : 1 },
                  ]}
                >
                  <NestledText
                    variant="caption"
                    style={[
                      styles.optionText,
                      (selectedRhythm === rhythm.value || item.rhythm === rhythm.value) &&
                        styles.optionTextSelected,
                    ]}
                  >
                    {rhythm.label}
                  </NestledText>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable
            onPress={handleHide}
            style={({ pressed }) => [
              styles.hideButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <MaterialCommunityIcons
              name="eye-off-outline"
              size={18}
              color={theme.colors.text.muted}
            />
            <NestledText variant="body2" style={styles.hideText}>
              Hide item
            </NestledText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
