import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { ChevronIcon } from '../../icons/ChevronIcon';
import { PlusIcon } from '../../icons/PlusIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { Face, type FaceTone } from '../foundation/Face';
import { NestledText } from '../foundation/NestledText';
import { useTextScalePreview } from '../foundation/TextScalePreview';

export type ListRowSize = 'compact' | 'regular' | 'tall';

export interface ListRowAction {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
}

export interface ListRowProps {
  title: string;
  subtitle?: string;
  subtitleTone?: 'muted' | 'needsYou';
  value?: string;
  face?: { initial: string; tone: FaceTone };
  size?: ListRowSize;
  struck?: boolean;
  showsMore?: boolean;
  showsPlus?: boolean;
  onPress?: () => void;
  action?: ListRowAction;
}

const MINIMUM_HEIGHTS: Record<ListRowSize, number> = {
  compact: layout.row.done,
  regular: layout.row.regular,
  tall: layout.row.kitchen,
};

const TITLE_VARIANTS: Record<ListRowSize, TextVariantName> = {
  compact: 'rowTitleDone',
  regular: 'rowTitleRegular',
  tall: 'rowTitleRegular',
};

const STACKING_TEXT_SCALE = 1.5;

export function ListRow({
  title,
  subtitle,
  subtitleTone = 'muted',
  value,
  face,
  size = 'regular',
  struck = false,
  showsMore = false,
  showsPlus = false,
  onPress,
  action,
}: ListRowProps) {
  const surface = useSurface();
  const { fontScale } = useWindowDimensions();
  const stacksValue = fontScale * useTextScalePreview() >= STACKING_TEXT_SCALE;
  const minHeight = MINIMUM_HEIGHTS[size];
  const spokenLabel = [title, subtitle, value].filter(Boolean).join(', ');

  return (
    <View style={[styles.row, { minHeight }]}>
      <Pressable
        style={[styles.main, { minHeight }]}
        onPress={onPress}
        disabled={!onPress}
        accessible
        accessibilityRole={onPress ? 'button' : 'text'}
        accessibilityLabel={spokenLabel}
      >
        {face ? <Face initial={face.initial} tone={face.tone} /> : null}
        <View style={styles.text}>
          <NestledText variant={TITLE_VARIANTS[size]} strike={struck}>
            {title}
          </NestledText>
          {subtitle ? (
            <NestledText
              variant="caption"
              color={subtitleTone === 'needsYou' ? surface.needsYou : surface.muted}
            >
              {subtitle}
            </NestledText>
          ) : null}
          {value && stacksValue ? <NestledText variant="rowValue">{value}</NestledText> : null}
        </View>
        {value && !stacksValue ? <NestledText variant="rowValue">{value}</NestledText> : null}
        {showsMore ? <ChevronIcon direction="more" color={surface.muted} /> : null}
        {showsPlus ? <PlusIcon color={surface.text} /> : null}
      </Pressable>
      {action ? (
        <Pressable
          style={styles.action}
          onPress={action.onPress}
          accessibilityRole="button"
          accessibilityLabel={action.accessibilityLabel}
        >
          <NestledText variant="sectionWord" color={surface.needsYou}>
            {action.label}
          </NestledText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -layout.section.cardSides,
    paddingHorizontal: layout.section.cardSides,
  },
  main: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.small,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
  action: {
    minHeight: layout.control.small,
    minWidth: layout.touchTarget.minimum,
    paddingLeft: spacing.medium + spacing.xxsmall,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
