import React from 'react';
import { StyleSheet, View } from 'react-native';

import type { MessageTone } from './messageStore';
import { MessageMarkIcon } from '../../icons/MessageMarkIcon';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { Touchable } from '../actions/Touchable';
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
        <Touchable
          onPress={onUndo}
          style={styles.undo}
          accessibilityRole="button"
          accessibilityLabel="Undo"
        >
          <NestledText variant="messageAction" color={colors.message.text}>
            Undo
          </NestledText>
        </Touchable>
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
    minWidth: layout.message.undoHeight,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
