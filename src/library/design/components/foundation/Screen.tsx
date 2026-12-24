import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FooterButtons } from './FooterButtons';
import { PaperBackground } from './PaperBackground';
import { SurfaceProvider } from '../../surface/SurfaceProvider';
import { surfaceColors, type SurfaceName } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { ScreenMessage } from '../feedback/ScreenMessage';

export type ContentStart = 'part' | 'rows' | 'note';

const CONTENT_TOP: Record<ContentStart, number> = {
  part: layout.headerToContent,
  rows: layout.headerToContentWhenRows,
  note: layout.headerToContent,
};

export interface ScreenProps {
  children: React.ReactNode;
  surface?: SurfaceName;
  header?: React.ReactNode;
  mainButton?: React.ReactNode;
  footer?: React.ReactNode;
  tabs?: React.ReactNode;
  scrolls?: boolean;
  hasTabBarBelow?: boolean;
  contentStartsWith?: ContentStart;
}

export function Screen({
  children,
  surface = 'paper',
  header,
  mainButton,
  footer,
  tabs,
  scrolls = true,
  hasTabBarBelow = false,
  contentStartsWith = 'part',
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const surfaceColor = surfaceColors[surface];
  const buttons = mainButton ?? footer;
  const tabsAreBelow = hasTabBarBelow || Boolean(tabs);
  const bottomInset = tabsAreBelow ? 0 : insets.bottom;
  const buttonsBottom = tabsAreBelow
    ? layout.screen.footerBottomWithTabs
    : Math.max(insets.bottom, layout.screen.footerBottom);
  const contentStyle = [styles.content, { paddingTop: CONTENT_TOP[contentStartsWith] }];

  return (
    <SurfaceProvider surface={surface}>
      <PaperBackground tone={surface}>
        <StatusBar style={surface === 'ink' ? 'light' : 'dark'} />
        <KeyboardAvoidingView
          style={styles.fill}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={[styles.header, { paddingTop: insets.top + layout.screen.headerTop }]}>
            {header}
          </View>
          <View style={styles.fill}>
            {scrolls ? (
              <ScrollView
                style={styles.fill}
                contentContainerStyle={contentStyle}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                {children}
              </ScrollView>
            ) : (
              <View style={[styles.fill, contentStyle]}>{children}</View>
            )}
            {scrolls ? (
              <LinearGradient
                pointerEvents="none"
                colors={[surfaceColor.backgroundClear, surfaceColor.background]}
                style={styles.fade}
              />
            ) : null}
          </View>
          <ScreenMessage hasMainButtonBelow={Boolean(buttons)} />
          {buttons ? (
            <View style={[styles.buttons, { paddingBottom: buttonsBottom }]}>
              <FooterButtons>{buttons}</FooterButtons>
            </View>
          ) : (
            <View style={{ height: bottomInset }} />
          )}
          {tabs}
        </KeyboardAvoidingView>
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
    paddingHorizontal: layout.screenPadding,
    paddingBottom: layout.contentBottom,
    gap: layout.gap.differentParts,
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: layout.scrollFade,
  },
  buttons: {
    paddingTop: layout.screen.footerTop,
    paddingHorizontal: layout.screenPadding,
    gap: layout.betweenButtons,
  },
});
