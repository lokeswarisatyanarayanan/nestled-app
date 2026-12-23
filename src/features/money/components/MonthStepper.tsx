import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { ChevronIcon } from '@/library/design/icons/ChevronIcon';
import { useSurface } from '@/library/design/surface/useSurface';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { haptics } from '@/library/haptics/haptics';

const ARROW_WIDTH = 40;
const NAME_MINIMUM_WIDTH = 38;

interface MonthStepperProps {
  monthName: string;
  onGoBefore?: () => void;
  onGoAfter?: () => void;
}

export function MonthStepper({ monthName, onGoBefore, onGoAfter }: MonthStepperProps) {
  const surface = useSurface();

  const press = (onPress?: () => void) => () => {
    if (!onPress) return;
    haptics.select();
    onPress();
  };

  return (
    <View style={styles.stepper}>
      <Pressable
        style={styles.arrow}
        onPress={press(onGoBefore)}
        disabled={!onGoBefore}
        accessibilityRole="button"
        accessibilityLabel="Month before"
        accessibilityState={{ disabled: !onGoBefore }}
      >
        <ChevronIcon direction="back" color={onGoBefore ? surface.text : colors.disabledText} />
      </Pressable>
      <NestledText variant="bodyStrong" align="center" style={styles.name}>
        {monthName}
      </NestledText>
      <Pressable
        style={styles.arrow}
        onPress={press(onGoAfter)}
        disabled={!onGoAfter}
        accessibilityRole="button"
        accessibilityLabel="Month after"
        accessibilityState={{ disabled: !onGoAfter }}
      >
        <ChevronIcon direction="more" color={onGoAfter ? surface.text : colors.disabledText} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrow: {
    width: ARROW_WIDTH,
    height: layout.touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    minWidth: NAME_MINIMUM_WIDTH,
  },
});
