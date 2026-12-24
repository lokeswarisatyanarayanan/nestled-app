import { Alert } from 'react-native';

export const LEAVE_QUESTION = {
  title: 'Leave without saving?',
  text: 'What you typed will be lost.',
  stay: 'Keep going',
  leave: 'Leave',
};

export function askBeforeLeaving(hasTyped: boolean, onLeave: () => void): void {
  if (!hasTyped) {
    onLeave();
    return;
  }

  Alert.alert(LEAVE_QUESTION.title, LEAVE_QUESTION.text, [
    { text: LEAVE_QUESTION.stay, style: 'cancel' },
    { text: LEAVE_QUESTION.leave, style: 'destructive', onPress: onLeave },
  ]);
}
