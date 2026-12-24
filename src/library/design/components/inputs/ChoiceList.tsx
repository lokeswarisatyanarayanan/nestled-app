import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export interface Choice {
  key: string;
  title: string;
  subtitle: string;
}

interface ChoiceListProps {
  label: string;
  choices: Choice[];
  selectedKey: string;
  onSelect: (key: string) => void;
}

export function ChoiceList({ label, choices, selectedKey, onSelect }: ChoiceListProps) {
  const surface = useSurface();

  return (
    <View style={styles.list} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {choices.map(choice => {
        const isSelected = choice.key === selectedKey;
        const foreground = isSelected ? surface.onText : surface.text;

        return (
          <Pressable
            key={choice.key}
            style={[
              styles.choice,
              { borderColor: surface.fieldBorder },
              isSelected && { backgroundColor: surface.text, borderColor: surface.text },
            ]}
            onPress={() => {
              haptics.select();
              onSelect(choice.key);
            }}
            accessibilityRole="radio"
            accessibilityLabel={`${choice.title}, ${choice.subtitle}`}
            accessibilityState={{ selected: isSelected, checked: isSelected }}
          >
            <NestledText variant="choiceTitle" color={foreground}>
              {choice.title}
            </NestledText>
            <NestledText variant="note" color={foreground} style={styles.subtitle}>
              {choice.subtitle}
            </NestledText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: layout.gap.together,
  },
  choice: {
    minHeight: layout.control.choice,
    borderWidth: layout.border.thin,
    borderRadius: radius.box,
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    justifyContent: 'center',
  },
  subtitle: {
    marginTop: spacing.xsmall - 1,
  },
});
