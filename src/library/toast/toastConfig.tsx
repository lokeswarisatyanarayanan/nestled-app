import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Toast, { type ToastConfig, type ToastConfigParams } from 'react-native-toast-message';

import { colors, layout, radius, spacing, typography } from '@library/design/theme';

interface NestledToastProps {
  onUndo?: () => void;
}

type ToastTone = 'fine' | 'needsYou';

const TONE_COLORS: Record<ToastTone, { background: string; text: string }> = {
  fine: { background: colors.meaning.fine, text: colors.meaning.onFine },
  needsYou: { background: colors.meaning.needsYou, text: colors.meaning.onNeedsYou },
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.medium,
    minHeight: layout.control.medium,
    alignSelf: 'stretch',
    marginHorizontal: spacing.large + spacing.xsmall,
    paddingVertical: spacing.xsmall,
    paddingLeft: spacing.large + spacing.xxsmall,
    paddingRight: spacing.xsmall + spacing.xxsmall,
    borderRadius: radius.medium,
  },
  textContainer: {
    flex: 1,
    paddingVertical: spacing.small,
  },
  title: {
    fontFamily: typography.fonts.primary.medium,
    fontSize: typography.sizes.large,
  },
  message: {
    fontFamily: typography.fonts.primary.regular,
    fontSize: typography.sizes.small,
  },
  undoButton: {
    minHeight: layout.control.small,
    minWidth: layout.touchTarget.minimum,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
    alignItems: 'center',
    justifyContent: 'center',
  },
  undoText: {
    fontFamily: typography.fonts.primary.bold,
    fontSize: typography.sizes.large,
    textDecorationLine: 'underline',
  },
});

function NestledToast({
  text1,
  text2,
  props,
  tone,
}: ToastConfigParams<NestledToastProps> & { tone: ToastTone }) {
  const toneColors = TONE_COLORS[tone];
  const textColor = { color: toneColors.text };

  const handleUndo = () => {
    props.onUndo?.();
    Toast.hide();
  };

  return (
    <View
      style={[styles.container, { backgroundColor: toneColors.background }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <View style={styles.textContainer}>
        {text1 ? (
          <Text
            style={[styles.title, textColor]}
            maxFontSizeMultiplier={typography.maxFontSizeMultiplier.title}
          >
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text
            style={[styles.message, textColor]}
            maxFontSizeMultiplier={typography.maxFontSizeMultiplier.title}
          >
            {text2}
          </Text>
        ) : null}
      </View>
      {props.onUndo ? (
        <Pressable
          onPress={handleUndo}
          style={styles.undoButton}
          accessibilityRole="button"
          accessibilityLabel="Undo"
        >
          <Text style={[styles.undoText, textColor]} maxFontSizeMultiplier={1.2}>
            Undo
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export const toastConfig: ToastConfig = {
  success: props => <NestledToast {...props} tone="fine" />,
  error: props => <NestledToast {...props} tone="needsYou" />,
  info: props => <NestledToast {...props} tone="fine" />,
};
