import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import ToastMessage, { type ToastConfig, type ToastConfigParams } from 'react-native-toast-message';

import { colors, surfaceColors, type SurfaceName } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

interface NestledToastProps {
  onUndo?: () => void;
  surface?: SurfaceName;
}

type ToastTone = 'fine' | 'needsYou';

function toastColors(tone: ToastTone, surface: SurfaceName) {
  if (tone === 'needsYou') {
    return { background: colors.meaning.needsYou, text: colors.meaning.onNeedsYou };
  }
  return { background: surfaceColors[surface].text, text: surfaceColors[surface].onText };
}

function NestledToast({
  text1,
  text2,
  props,
  tone,
}: ToastConfigParams<NestledToastProps> & { tone: ToastTone }) {
  const { background, text } = toastColors(tone, props.surface ?? 'paper');

  const handleUndo = () => {
    props.onUndo?.();
    ToastMessage.hide();
  };

  return (
    <View
      style={[styles.container, { backgroundColor: background }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <View style={styles.textContainer}>
        {text1 ? (
          <NestledText variant="toast" color={text}>
            {text1}
          </NestledText>
        ) : null}
        {text2 ? (
          <NestledText variant="caption" color={text}>
            {text2}
          </NestledText>
        ) : null}
      </View>
      {props.onUndo ? (
        <Pressable
          onPress={handleUndo}
          style={styles.undoButton}
          accessibilityRole="button"
          accessibilityLabel="Undo"
        >
          <NestledText variant="toastAction" color={text} style={styles.undoText}>
            Undo
          </NestledText>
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

export function ToastHost() {
  return <ToastMessage config={toastConfig} />;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.medium,
    minHeight: layout.control.medium,
    alignSelf: 'stretch',
    marginHorizontal: layout.screenPadding,
    paddingVertical: spacing.xsmall,
    paddingLeft: spacing.large + spacing.xxsmall,
    paddingRight: spacing.xsmall + spacing.xxsmall,
    borderRadius: radius.medium,
  },
  textContainer: {
    flex: 1,
    paddingVertical: spacing.small,
  },
  undoButton: {
    minHeight: layout.control.small,
    minWidth: layout.touchTarget.minimum,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
    alignItems: 'center',
    justifyContent: 'center',
  },
  undoText: {
    textDecorationLine: 'underline',
  },
});
