import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { MessageTone } from './messageStore';
import { MessageMarkIcon } from '../../icons/MessageMarkIcon';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { NestledText } from '../foundation/NestledText';

export interface MessageStripProps {
  text: string;
  tone?: MessageTone;
  onUndo?: () => void;
}

export function MessageStrip({ text, tone = 'worked', onUndo }: MessageStripProps) {
  const surface = useSurface();
  const failed = tone === 'failed';

  return (
    <View
      style={[styles.strip, { backgroundColor: surface.message, borderColor: surface.messageLine }]}
      accessibilityRole="alert"
    >
      <MessageMarkIcon
        kind={failed ? 'cross' : 'tick'}
        size={layout.message.tickCircle}
        circleColor={failed ? colors.message.failedMark : colors.message.mark}
        markColor={colors.message.onMark}
      />
      <NestledText variant="message" color={colors.message.text} style={styles.text}>
        {text}
      </NestledText>
      {onUndo ? (
        <Pressable
          onPress={onUndo}
          style={styles.undo}
          accessibilityRole="button"
          accessibilityLabel="Undo"
        >
          <NestledText variant="messageAction" color={colors.message.undoText}>
            Undo
          </NestledText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.message.gap,
    minHeight: layout.message.height,
    paddingVertical: layout.message.verticalPadding,
    paddingHorizontal: layout.message.sidePadding,
    borderTopWidth: layout.message.line,
    borderBottomWidth: layout.message.line,
  },
  text: {
    flex: 1,
  },
  undo: {
    flexShrink: 0,
    minHeight: layout.message.undoHeight,
    paddingHorizontal: layout.message.undoSidePadding,
    borderRadius: radius.messageUndo,
    backgroundColor: colors.message.undoBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
