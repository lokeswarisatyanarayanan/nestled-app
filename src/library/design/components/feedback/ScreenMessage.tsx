import React from 'react';
import { StyleSheet, View } from 'react-native';

import { undoMessage, useMessageStore } from './messageStore';
import { MessageStrip } from './MessageStrip';
import { layout } from '../../theme/constants';

interface ScreenMessageProps {
  hasMainButtonBelow: boolean;
}

export function ScreenMessage({ hasMainButtonBelow }: ScreenMessageProps) {
  const message = useMessageStore(state => state.current);
  if (!message) return null;

  return (
    <View style={[styles.space, hasMainButtonBelow ? styles.aboveButton : styles.aboveTabs]}>
      <MessageStrip
        key={message.id}
        text={message.text}
        tone={message.tone}
        onUndo={message.onUndo ? undoMessage : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  space: {
    marginTop: layout.message.gapAbove,
  },
  aboveButton: {
    marginBottom: layout.message.gapBelowWithButton,
  },
  aboveTabs: {
    marginBottom: layout.message.gapBelowWithTabs,
  },
});
