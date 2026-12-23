import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ToastConfig } from 'react-native-toast-message';

import { colors, radius, spacing, typography, shadows } from '@library/design/theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    marginHorizontal: spacing.large,
    borderRadius: radius.large,
    ...shadows.card,
  },
  success: {
    backgroundColor: colors.palette.white,
    borderLeftWidth: 4,
    borderLeftColor: colors.palette.green500,
  },
  error: {
    backgroundColor: colors.palette.white,
    borderLeftWidth: 4,
    borderLeftColor: colors.palette.red500,
  },
  info: {
    backgroundColor: colors.palette.white,
    borderLeftWidth: 4,
    borderLeftColor: colors.palette.pink700,
  },
  iconContainer: {
    marginRight: spacing.medium,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontFamily: typography.fonts.primary.bold,
    fontSize: typography.sizes.medium,
    color: colors.text.primary,
    marginBottom: spacing.xxsmall,
  },
  message: {
    fontFamily: typography.fonts.primary.regular,
    fontSize: typography.sizes.small,
    color: colors.text.secondary,
  },
});

interface ToastProps {
  text1?: string;
  text2?: string;
}

const SuccessToast = ({ text1, text2 }: ToastProps) => (
  <View style={[styles.container, styles.success]}>
    <View style={styles.iconContainer}>
      <MaterialCommunityIcons name="check-circle" size={24} color={colors.palette.green500} />
    </View>
    <View style={styles.textContainer}>
      {text1 ? <Text style={styles.title}>{text1}</Text> : null}
      {text2 ? <Text style={styles.message}>{text2}</Text> : null}
    </View>
  </View>
);

const ErrorToast = ({ text1, text2 }: ToastProps) => (
  <View style={[styles.container, styles.error]}>
    <View style={styles.iconContainer}>
      <MaterialCommunityIcons name="alert-circle" size={24} color={colors.palette.red500} />
    </View>
    <View style={styles.textContainer}>
      {text1 ? <Text style={styles.title}>{text1}</Text> : null}
      {text2 ? <Text style={styles.message}>{text2}</Text> : null}
    </View>
  </View>
);

const InfoToast = ({ text1, text2 }: ToastProps) => (
  <View style={[styles.container, styles.info]}>
    <View style={styles.iconContainer}>
      <MaterialCommunityIcons name="information" size={24} color={colors.palette.pink700} />
    </View>
    <View style={styles.textContainer}>
      {text1 ? <Text style={styles.title}>{text1}</Text> : null}
      {text2 ? <Text style={styles.message}>{text2}</Text> : null}
    </View>
  </View>
);

export const toastConfig: ToastConfig = {
  success: props => <SuccessToast text1={props.text1} text2={props.text2} />,
  error: props => <ErrorToast text1={props.text1} text2={props.text2} />,
  info: props => <InfoToast text1={props.text1} text2={props.text2} />,
};
