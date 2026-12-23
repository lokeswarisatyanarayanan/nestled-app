import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { textVariants, typography, type TextVariantName } from '../../theme/typography';
import { RoundButton } from '../actions/RoundButton';
import { NestledText } from '../foundation/NestledText';

export type ScreenTitleSize = 'inner' | 'tab' | 'shop';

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
const COUNT_GAP_SCALE = 0.22;

function titleVariantFor(titleSize: ScreenTitleSize, hasCount: boolean): TextVariantName {
  if (titleSize === 'tab') return 'titleTab';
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
  const countSize = textVariants[variant].fontSize * typography.titleCountScale;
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
            >
              {count ? (
                <NestledText
                  variant={variant}
                  style={[styles.count, { fontSize: countSize }]}
                >{`${count}`}</NestledText>
              ) : null}
              {count ? (
                <NestledText
                  variant={variant}
                  style={{ fontSize: countSize * COUNT_GAP_SCALE * 3 }}
                >
                  {' '}
                </NestledText>
              ) : null}
              {title}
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
  count: {
    fontFamily: typography.fonts.primary.semiBold,
    letterSpacing: -1,
  },
  underLine: {
    marginTop: layout.titleToSubtitle,
  },
});
