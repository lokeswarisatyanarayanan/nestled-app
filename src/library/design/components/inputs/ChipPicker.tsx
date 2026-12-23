import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { SmallTickIcon } from '../../icons/SmallTickIcon';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export interface ChipItem {
  key: string;
  label: string;
  selected: boolean;
}

export interface ChipGroup {
  name: string;
  items: ChipItem[];
}

interface ChipProps {
  item: ChipItem;
  onToggle: (key: string) => void;
}

function Chip({ item, onToggle }: ChipProps) {
  const surface = useSurface();
  const foreground = item.selected ? surface.onText : surface.text;
  const unselectedBorder = surface.name === 'ink' ? surface.text : surface.fieldBorder;

  return (
    <Pressable
      style={[
        styles.chip,
        {
          backgroundColor: item.selected ? surface.text : colors.transparent,
          borderColor: item.selected ? surface.text : unselectedBorder,
        },
      ]}
      onPress={() => {
        haptics.select();
        onToggle(item.key);
      }}
      accessibilityRole="checkbox"
      accessibilityLabel={item.label}
      accessibilityState={{ checked: item.selected }}
    >
      {item.selected ? <SmallTickIcon color={foreground} /> : null}
      <NestledText variant="chip" color={foreground}>
        {item.label}
      </NestledText>
    </Pressable>
  );
}

interface ChipPickerProps {
  groups: ChipGroup[];
  onToggle: (key: string) => void;
}

export function ChipPicker({ groups, onToggle }: ChipPickerProps) {
  return (
    <View>
      {groups.map(group => (
        <View key={group.name} style={styles.group}>
          <NestledText variant="heading" style={styles.groupName}>
            {group.name}
          </NestledText>
          <View style={styles.chips}>
            {group.items.map(item => (
              <Chip key={item.key} item={item} onToggle={onToggle} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    paddingTop: spacing.large + spacing.xxsmall,
  },
  groupName: {
    marginBottom: spacing.small,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.small,
  },
  chip: {
    minHeight: layout.control.small,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
    paddingVertical: spacing.xsmall,
    borderWidth: layout.border.medium,
    borderRadius: radius.control,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small - 1,
  },
});
