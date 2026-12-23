import React, { memo, useState } from 'react';
import { View, Pressable, TextInput } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { CartItem } from '../domain';
import { useComponentStyles } from './styles';

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

interface Props {
  item: CartItem;
  onAdd: () => void;
  onRemove: () => void;
  onTogglePickedUp: () => void;
  onMarkNotAvailable: () => void;
  onUpdateNote: (note: string) => void;
  isLast: boolean;
  isSelectionMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: () => void;
}

export const CartItemRow = memo(function CartItemRow({
  item,
  onAdd,
  onRemove,
  onTogglePickedUp,
  onMarkNotAvailable,
  onUpdateNote,
  isLast,
  isSelectionMode = false,
  isSelected = false,
  onToggleSelect,
}: Props) {
  const { cartItemRow: styles, theme } = useComponentStyles();
  const [isExpanded, setIsExpanded] = useState(false);
  const [noteText, setNoteText] = useState(item.note || '');

  const isPickedUp = item.status === 'picked_up';
  const isNotAvailable = item.status === 'not_available';
  const isAssigned = !!item.assignedTo;

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleNoteChange = (text: string) => {
    setNoteText(text);
    onUpdateNote(text);
  };

  const handlePress = () => {
    if (isSelectionMode && item.status === 'need') {
      onToggleSelect?.();
    } else if (isNotAvailable) {
      onMarkNotAvailable();
    } else {
      onTogglePickedUp();
    }
  };

  return (
    <Animated.View
      layout={LinearTransition.duration(200)}
      style={[
        styles.container,
        !isLast && styles.containerWithBorder,
        isPickedUp && styles.containerPickedUp,
        isAssigned && styles.containerAssigned,
      ]}
    >
      <Pressable
        onPress={isExpanded ? undefined : handlePress}
        onLongPress={isExpanded || isSelectionMode ? undefined : onMarkNotAvailable}
        delayLongPress={500}
        style={({ pressed }) => [
          styles.mainRow,
          { opacity: pressed && !isExpanded ? layout.opacity.pressed : 1 },
        ]}
      >
        {isSelectionMode && item.status === 'need' && (
          <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
            {isSelected && (
              <MaterialCommunityIcons name="check" size={14} color={theme.colors.palette.white} />
            )}
          </View>
        )}
        <Image
          source={{ uri: item.iconUrl }}
          style={[styles.icon, (isPickedUp || isNotAvailable) && styles.iconFaded]}
          placeholder={{ blurhash: BLURHASH }}
          contentFit="contain"
          transition={200}
          cachePolicy="memory-disk"
        />
        <View style={styles.content}>
          <NestledText
            variant="body2"
            style={[
              styles.name,
              isPickedUp && styles.namePickedUp,
              isNotAvailable && styles.nameNA,
            ]}
            numberOfLines={1}
          >
            {item.name}
          </NestledText>
        </View>

        {isPickedUp ? (
          <MaterialCommunityIcons
            name="check-circle"
            size={22}
            color={theme.colors.button.primary}
          />
        ) : isNotAvailable ? (
          <MaterialCommunityIcons
            name="minus-circle-outline"
            size={22}
            color={theme.colors.text.muted}
          />
        ) : (
          <View style={styles.quantitySection}>
            <Pressable
              onPress={e => {
                e.stopPropagation();
                onRemove();
              }}
              hitSlop={layout.hitSlop.small}
              style={({ pressed }) => [
                styles.quantityButton,
                { opacity: pressed ? layout.opacity.pressed : 1 },
              ]}
            >
              <MaterialCommunityIcons
                name="minus"
                size={layout.icon.small}
                color={theme.colors.button.primary}
              />
            </Pressable>

            <NestledText variant="body2" style={styles.quantity}>
              {item.quantity}
            </NestledText>

            <Pressable
              onPress={e => {
                e.stopPropagation();
                onAdd();
              }}
              hitSlop={layout.hitSlop.small}
              style={({ pressed }) => [
                styles.quantityButton,
                { opacity: pressed ? layout.opacity.pressed : 1 },
              ]}
            >
              <MaterialCommunityIcons
                name="plus"
                size={layout.icon.small}
                color={theme.colors.button.primary}
              />
            </Pressable>
          </View>
        )}
      </Pressable>

      {!isPickedUp && !isNotAvailable && (
        <View style={styles.secondRow}>
          {item.note && !isExpanded ? (
            <Pressable
              onPress={handleToggleExpand}
              hitSlop={layout.hitSlop.small}
              style={({ pressed }) => [
                styles.noteDisplay,
                { opacity: pressed ? layout.opacity.pressed : 1 },
              ]}
            >
              <NestledText variant="caption" style={styles.noteText} numberOfLines={1}>
                {item.note}
              </NestledText>
              <NestledText variant="caption" style={styles.editButton}>
                Edit
              </NestledText>
            </Pressable>
          ) : !isExpanded ? (
            <Pressable
              onPress={handleToggleExpand}
              hitSlop={layout.hitSlop.small}
              style={({ pressed }) => [
                styles.addNoteButton,
                { opacity: pressed ? layout.opacity.pressed : 1 },
              ]}
            >
              <NestledText variant="caption" style={styles.addNoteText}>
                + Add note
              </NestledText>
            </Pressable>
          ) : null}

          {item.addedBy && (
            <NestledText variant="caption" style={styles.addedByText}>
              by {item.addedBy.name}
            </NestledText>
          )}
        </View>
      )}

      {isExpanded && !isPickedUp && !isNotAvailable && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(150)}
          style={styles.noteSection}
        >
          <TextInput
            style={styles.noteInput}
            placeholder="Add a note (e.g., brand preference, size...)"
            placeholderTextColor={theme.colors.text.placeholder}
            value={noteText}
            onChangeText={handleNoteChange}
            multiline
            numberOfLines={2}
          />
          <Pressable
            onPress={handleToggleExpand}
            style={({ pressed }) => [
              styles.doneButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <NestledText variant="caption" style={styles.doneButtonText}>
              Done
            </NestledText>
          </Pressable>
        </Animated.View>
      )}
    </Animated.View>
  );
});
