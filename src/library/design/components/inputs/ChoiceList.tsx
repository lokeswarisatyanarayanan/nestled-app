import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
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
        const foreground = surface.text;

        return (
          <Touchable
            key={choice.key}
            feel="button"
            buzz="select"
            style={[
              styles.choice,
              { borderColor: surface.fieldBorder },
              isSelected && styles.chosen,
              isSelected && { backgroundColor: surface.card, borderColor: surface.text },
            ]}
            onPress={() => onSelect(choice.key)}
            accessibilityRole="radio"
            accessibilityLabel={[choice.title, choice.subtitle].filter(Boolean).join(', ')}
            accessibilityState={{ selected: isSelected, checked: isSelected }}
          >
            <NestledText variant="choiceTitle" color={foreground}>
              {choice.title}
            </NestledText>
            {choice.subtitle ? (
              <NestledText variant="note" color={foreground} style={styles.subtitle}>
                {choice.subtitle}
              </NestledText>
            ) : null}
          </Touchable>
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
  chosen: {
    borderWidth: layout.border.thick,
  },
  subtitle: {
    marginTop: spacing.xsmall - 1,
  },
});
