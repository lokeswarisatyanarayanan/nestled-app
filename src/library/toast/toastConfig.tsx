import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Toast, { type ToastConfig, type ToastConfigParams } from 'react-native-toast-message';

import { colors, layout, radius, spacing, typography } from '@library/design/theme';

interface NestledToastProps {
  onUndo?: () => void;
}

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
    backgroundColor: colors.meaning.needsYou,
  },
  textContainer: {
    flex: 1,
    paddingVertical: spacing.small,
  },
  title: {
    fontFamily: typography.fonts.primary.medium,
    fontSize: typography.sizes.large,
    color: colors.meaning.onNeedsYou,
  },
  message: {
    fontFamily: typography.fonts.primary.regular,
    fontSize: typography.sizes.small,
    color: colors.meaning.onNeedsYou,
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
    color: colors.meaning.onNeedsYou,
    textDecorationLine: 'underline',
  },
});

function NestledToast({ text1, text2, props }: ToastConfigParams<NestledToastProps>) {
  const handleUndo = () => {
    props.onUndo?.();
    Toast.hide();
  };

  return (
    <View style={styles.container} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <View style={styles.textContainer}>
        {text1 ? (
          <Text style={styles.title} maxFontSizeMultiplier={typography.maxFontSizeMultiplier.title}>
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text
            style={styles.message}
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
          <Text style={styles.undoText} maxFontSizeMultiplier={1.2}>
            Undo
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export const toastConfig: ToastConfig = {
  success: props => <NestledToast {...props} />,
  error: props => <NestledToast {...props} />,
  info: props => <NestledToast {...props} />,
};
