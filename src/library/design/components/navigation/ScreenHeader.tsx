import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ChevronIcon } from '../../icons/ChevronIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { NestledText } from '../foundation/NestledText';

export type ScreenTitleSize = 'regular' | 'medium' | 'large';

export interface ScreenHeaderAction {
  label: string;
  onPress: () => void;
}

export interface ScreenHeaderProps {
  title: string;
  titleSize?: ScreenTitleSize;
  subtitle?: string;
  back?: ScreenHeaderAction;
  step?: string;
  action?: ScreenHeaderAction;
  accessory?: React.ReactNode;
  onTitleLongPress?: () => void;
}

const TITLE_VARIANTS: Record<ScreenTitleSize, TextVariantName> = {
  regular: 'title',
  medium: 'titleMedium',
  large: 'titleLarge',
};

export function ScreenHeader({
  title,
  titleSize = 'regular',
  subtitle,
  back,
  step,
  action,
  accessory,
  onTitleLongPress,
}: ScreenHeaderProps) {
  const surface = useSurface();
  const hasBar = Boolean(back || step || action);

  return (
    <View>
      {hasBar ? (
        <View style={styles.bar}>
          {back ? (
            <Pressable
              style={styles.back}
              onPress={back.onPress}
              accessibilityRole="button"
              accessibilityLabel={back.label}
            >
              <ChevronIcon direction="back" color={surface.text} />
              <NestledText variant="buttonSmall">{back.label}</NestledText>
            </Pressable>
          ) : null}
          {step ? (
            <NestledText variant="caption" color={surface.muted} style={styles.trailing}>
              {step}
            </NestledText>
          ) : null}
          {action ? (
            <Pressable
              style={[styles.action, styles.trailing]}
              onPress={action.onPress}
              accessibilityRole="button"
              accessibilityLabel={action.label}
            >
              <NestledText variant="buttonSmall" color={surface.needsYou}>
                {action.label}
              </NestledText>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      <View style={styles.titleRow}>
        {title ? (
          <NestledText
            variant={TITLE_VARIANTS[titleSize]}
            style={styles.title}
            onLongPress={onTitleLongPress}
            suppressHighlighting
          >
            {title}
          </NestledText>
        ) : null}
        {accessory}
      </View>
      {subtitle ? (
        <NestledText variant="body" color={surface.muted} style={styles.subtitle}>
          {subtitle}
        </NestledText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: layout.touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    minHeight: layout.touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    paddingRight: spacing.medium,
  },
  trailing: {
    marginLeft: 'auto',
  },
  action: {
    minHeight: layout.touchTarget.minimum,
    justifyContent: 'center',
    paddingLeft: spacing.medium + spacing.xxsmall,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.small + spacing.xxsmall,
  },
  title: {
    flexShrink: 1,
    marginTop: spacing.xsmall,
  },
  subtitle: {
    marginTop: spacing.small,
  },
});
