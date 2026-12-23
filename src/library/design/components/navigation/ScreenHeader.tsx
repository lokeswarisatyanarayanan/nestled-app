import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import type { TextVariantName } from '../../theme/typography';
import { RoundButton } from '../actions/RoundButton';
import { NestledText } from '../foundation/NestledText';

export type ScreenTitleSize = 'inner' | 'tab' | 'month' | 'shop';

export interface ScreenHeaderAction {
  label: string;
  onPress: () => void;
}

export interface ScreenHeaderProps {
  screenName?: string;
  title?: string;
  count?: string;
  titleSize?: ScreenTitleSize;
  subtitle?: string;
  step?: string;
  back?: ScreenHeaderAction;
  leading?: React.ReactNode;
  accessory?: React.ReactNode;
  onTitleLongPress?: () => void;
}

const CANCEL_LABEL = 'Cancel';
const BACK_LABEL = 'Back';
const SMALLEST_TITLE_SCALE = 0.6;

function titleVariantFor(titleSize: ScreenTitleSize, hasCount: boolean): TextVariantName {
  if (titleSize === 'tab') return 'titleTab';
  if (titleSize === 'month') return 'titleMonth';
  if (titleSize === 'shop') return hasCount ? 'titleShop' : 'titleShopDone';
  return 'title';
}

export function ScreenHeader({
  screenName,
  title,
  count,
  titleSize = 'inner',
  subtitle,
  step,
  back,
  leading,
  accessory,
  onTitleLongPress,
}: ScreenHeaderProps) {
  const surface = useSurface();
  const variant = titleVariantFor(titleSize, Boolean(count));
  const linesUpWithButton = titleSize === 'inner';
  const cancels = back?.label === CANCEL_LABEL;
  const underLine = step && subtitle ? `${step}. ${subtitle}` : (step ?? subtitle);
  const hasRow = Boolean(back || leading || title || accessory);

  return (
    <View>
      {title ? null : (
        <View
          style={styles.name}
          accessible
          accessibilityRole="header"
          accessibilityLabel={screenName}
        />
      )}
      {hasRow ? (
        <View style={[styles.row, linesUpWithButton ? styles.fromTop : styles.centred]}>
          {back ? (
            <RoundButton
              icon={cancels ? 'cross' : 'back'}
              accessibilityLabel={cancels ? CANCEL_LABEL : BACK_LABEL}
              onPress={back.onPress}
            />
          ) : null}
          {leading}
          {title ? (
            <NestledText
              variant={variant}
              style={[styles.title, linesUpWithButton && back ? styles.titleBesideButton : null]}
              accessibilityRole="header"
              onLongPress={onTitleLongPress}
              suppressHighlighting
              numberOfLines={linesUpWithButton ? undefined : 1}
              adjustsFontSizeToFit={!linesUpWithButton}
              minimumFontScale={SMALLEST_TITLE_SCALE}
            >
              {count ? `${count} ${title}` : title}
            </NestledText>
          ) : null}
          {accessory}
        </View>
      ) : null}
      {underLine ? (
        <NestledText variant="body" color={surface.muted} style={styles.underLine}>
          {underLine}
        </NestledText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  name: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: layout.backToTitle,
  },
  fromTop: {
    alignItems: 'flex-start',
  },
  centred: {
    alignItems: 'center',
  },
  title: {
    flex: 1,
    minWidth: 0,
  },
  titleBesideButton: {
    paddingTop: layout.header.titleTop,
  },
  underLine: {
    marginTop: layout.titleToSubtitle,
  },
});
