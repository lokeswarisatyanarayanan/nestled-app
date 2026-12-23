import React from 'react';
import { View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Line } from 'react-native-svg';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { CartSection } from '../domain';
import { CartItemRow } from './CartItemRow';
import { useComponentStyles } from './styles';

interface Props {
  section: CartSection;
  onAddQuantity: (itemId: string) => void;
  onRemoveQuantity: (itemId: string) => void;
  onTogglePickedUp: (itemId: string) => void;
  onMarkNotAvailable: (itemId: string) => void;
  onUpdateNote: (itemId: string, note: string) => void;
  isSelectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (itemId: string) => void;
}

export function CategorySection({
  section,
  onAddQuantity,
  onRemoveQuantity,
  onTogglePickedUp,
  onMarkNotAvailable,
  onUpdateNote,
  isSelectionMode = false,
  selectedIds = new Set(),
  onToggleSelect,
}: Props) {
  const { categorySection: styles, theme } = useComponentStyles();

  const pickedUpCount = section.items.filter(item => item.status === 'picked_up').length;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons
            name={section.icon as keyof typeof MaterialCommunityIcons.glyphMap}
            size={18}
            color={theme.colors.icon.active}
          />
        </View>
        <NestledText variant="body1" style={styles.title}>
          {section.category}
        </NestledText>
        <NestledText variant="caption" style={styles.count}>
          {pickedUpCount > 0
            ? `${pickedUpCount}/${section.items.length} picked`
            : `${section.items.length} ${section.items.length === 1 ? 'item' : 'items'}`}
        </NestledText>
      </View>

      <Svg height="1" width="100%" style={styles.divider}>
        <Line
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          stroke={theme.colors.border.default}
          strokeWidth={layout.border.medium}
          strokeDasharray="6,4"
        />
      </Svg>

      <View style={styles.items}>
        {section.items.map((item, index) => (
          <CartItemRow
            key={item.id}
            item={item}
            onAdd={() => onAddQuantity(item.id)}
            onRemove={() => onRemoveQuantity(item.id)}
            onTogglePickedUp={() => onTogglePickedUp(item.id)}
            onMarkNotAvailable={() => onMarkNotAvailable(item.id)}
            onUpdateNote={note => onUpdateNote(item.id, note)}
            isLast={index === section.items.length - 1}
            isSelectionMode={isSelectionMode}
            isSelected={selectedIds.has(item.id)}
            onToggleSelect={() => onToggleSelect?.(item.id)}
          />
        ))}
      </View>
    </View>
  );
}
