import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptics } from '@/library/haptics/haptics';

import { askBeforeLeaving } from './askBeforeLeaving';
import { FooterButtons } from './FooterButtons';
import { NestledText } from './NestledText';
import { TabsBelow } from './TabsBelow';
import { useSheetSlide } from '../../motion/useSheetSlide';
import { SurfaceProvider } from '../../surface/SurfaceProvider';
import { colors, surfaceColors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { ScreenMessage } from '../feedback/ScreenMessage';

export type SheetLeaveWord = 'Cancel' | 'Back' | 'Not yet' | 'Done';

export interface SheetProps {
  title: string;
  subtitle?: string;
  leaveWord?: SheetLeaveWord;
  onLeave: () => void;
  hasTyped?: boolean;
  fillsThePage?: boolean;
  mainButton?: React.ReactNode;
  children: React.ReactNode;
}

export function Sheet({
  title,
  subtitle,
  leaveWord = 'Cancel',
  onLeave,
  hasTyped = false,
  fillsThePage = false,
  mainButton,
  children,
}: SheetProps) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const tallest = windowHeight - insets.top - layout.sheet.top;
  const paper = surfaceColors.paper;
  const leave = () => askBeforeLeaving(hasTyped, () => closeThen(onLeave));
  const { slideStyle, dragHandlers, closeThen } = useSheetSlide(leave);

  return (
    <SurfaceProvider surface="paper">
      <TabsBelow shown={false}>
        <StatusBar style="light" />
        <View style={styles.fill}>
          <Pressable
            style={[StyleSheet.absoluteFill, styles.behind]}
            onPress={leave}
            accessibilityRole="button"
            accessibilityLabel={`${leaveWord}, close ${title}`}
          />
          <KeyboardAvoidingView
            style={styles.holder}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            pointerEvents="box-none"
          >
            <Animated.View
              style={[
                styles.sheet,
                { backgroundColor: paper.background, maxHeight: tallest },
                fillsThePage ? { height: tallest } : null,
                slideStyle,
              ]}
              accessibilityViewIsModal
            >
              <View style={styles.top} {...dragHandlers}>
                <View style={styles.grabber} />
                <View style={styles.header}>
                  <Pressable
                    style={styles.leave}
                    onPress={() => {
                      haptics.light();
                      leave();
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={leaveWord}
                  >
                    <NestledText variant="cancel" numberOfLines={1}>
                      {leaveWord}
                    </NestledText>
                  </Pressable>
                  <NestledText
                    variant="titleSheet"
                    align="center"
                    numberOfLines={1}
                    style={styles.title}
                  >
                    {title}
                  </NestledText>
                  <View style={styles.leave} />
                </View>
              </View>
              <ScrollView
                style={fillsThePage ? styles.fill : styles.shrinks}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                {subtitle ? (
                  <NestledText variant="subtitle" color={paper.muted}>
                    {subtitle}
                  </NestledText>
                ) : null}
                {children}
              </ScrollView>
              <ScreenMessage hasMainButtonBelow={Boolean(mainButton)} />
              <View
                style={[
                  styles.buttons,
                  { paddingBottom: Math.max(insets.bottom, layout.screen.footerBottom) },
                ]}
              >
                {mainButton ? <FooterButtons>{mainButton}</FooterButtons> : null}
              </View>
            </Animated.View>
          </KeyboardAvoidingView>
        </View>
      </TabsBelow>
    </SurfaceProvider>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  shrinks: {
    flexGrow: 0,
    flexShrink: 1,
  },
  behind: {
    backgroundColor: colors.sheetDim,
  },
  holder: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    overflow: 'hidden',
  },
  top: {
    paddingTop: layout.sheet.headerTop,
    paddingHorizontal: layout.screenPadding,
  },
  grabber: {
    alignSelf: 'center',
    width: layout.sheet.grabberWidth,
    height: layout.sheet.grabberHeight,
    borderRadius: layout.sheet.grabberHeight / 2,
    backgroundColor: colors.grabber,
    marginBottom: layout.sheet.grabberToHeader,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.sheet.headerHeight,
  },
  leave: {
    width: layout.sheet.sideWord,
    minHeight: layout.sheet.headerHeight,
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    minWidth: 0,
  },
  content: {
    paddingTop: layout.headerToContent,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: layout.contentBottom,
    gap: layout.gap.differentParts,
  },
  buttons: {
    paddingTop: layout.screen.footerTop,
    paddingHorizontal: layout.screenPadding,
    gap: layout.betweenButtons,
  },
});
