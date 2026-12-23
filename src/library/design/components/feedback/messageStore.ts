import { AccessibilityInfo } from 'react-native';

import { create } from 'zustand';

import { layout } from '../../theme/constants';

export type MessageTone = 'worked' | 'failed';

export interface ScreenMessage {
  id: number;
  text: string;
  tone: MessageTone;
  onUndo?: () => void;
}

export interface MessageOptions {
  text: string;
  tone?: MessageTone;
  onUndo?: () => void;
}

interface MessageState {
  current: ScreenMessage | null;
}

const MILLISECONDS = 1000;

export const useMessageStore = create<MessageState>(() => ({ current: null }));

let hideTimer: ReturnType<typeof setTimeout> | null = null;
let lastMessageId = 0;

function clearHideTimer(): void {
  if (hideTimer) clearTimeout(hideTimer);
  hideTimer = null;
}

export function hideMessage(): void {
  clearHideTimer();
  useMessageStore.setState({ current: null });
}

export function showMessage({ text, tone = 'worked', onUndo }: MessageOptions): void {
  clearHideTimer();
  lastMessageId += 1;
  useMessageStore.setState({ current: { id: lastMessageId, text, tone, onUndo } });
  AccessibilityInfo.announceForAccessibility(onUndo ? `${text}. Undo is available.` : text);
  hideTimer = setTimeout(hideMessage, layout.message.seconds * MILLISECONDS);
}

export function undoMessage(): void {
  const { current } = useMessageStore.getState();
  hideMessage();
  current?.onUndo?.();
}
