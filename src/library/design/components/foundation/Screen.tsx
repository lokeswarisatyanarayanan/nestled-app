import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PaperBackground } from './PaperBackground';
import { SurfaceProvider } from '../../surface/SurfaceProvider';
import type { SurfaceName } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';

const HEADER_TOP_GAP = 5;
const FOOTER_BOTTOM_GAP = 8;
const FOOTER_BOTTOM_GAP_ABOVE_TABS = 12;

export interface ScreenProps {
  children: React.ReactNode;
  surface?: SurfaceName;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  overlay?: React.ReactNode;
  scrolls?: boolean;
  hasTabBarBelow?: boolean;
}

export function Screen({
  children,
  surface = 'paper',
  header,
  footer,
  overlay,
  scrolls = true,
  hasTabBarBelow = false,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const bottomInset = hasTabBarBelow ? 0 : insets.bottom;
  const footerBottomGap = hasTabBarBelow ? FOOTER_BOTTOM_GAP_ABOVE_TABS : FOOTER_BOTTOM_GAP;

  return (
    <SurfaceProvider surface={surface}>
      <PaperBackground tone={surface}>
        <StatusBar style={surface === 'ink' ? 'light' : 'dark'} />
        <KeyboardAvoidingView
          style={styles.fill}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={[styles.header, { paddingTop: insets.top + HEADER_TOP_GAP }]}>{header}</View>
          {scrolls ? (
            <ScrollView
              style={styles.fill}
              contentContainerStyle={styles.content}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          ) : (
            <View style={[styles.fill, styles.content]}>{children}</View>
          )}
          {footer ? (
            <View style={[styles.footer, { paddingBottom: bottomInset + footerBottomGap }]}>
              {footer}
            </View>
          ) : (
            <View style={{ height: bottomInset }} />
          )}
        </KeyboardAvoidingView>
        {overlay}
      </PaperBackground>
    </SurfaceProvider>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  header: {
    paddingHorizontal: layout.screenPadding,
  },
  content: {
    paddingTop: spacing.xsmall,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: layout.screenPadding,
  },
  footer: {
    paddingTop: spacing.small + spacing.xxsmall,
    paddingHorizontal: layout.screenPadding,
    gap: spacing.small,
  },
});
