import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';

import {
  displayTypedAmount,
  paiseFromTyped,
  typeAmountKey,
  type AmountKey,
} from '../../domain/amountTyping';

export function useBillScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [typed, setTyped] = useState('');

  const goToSplit = () => {
    const amountPaise = paiseFromTyped(typed);
    const trimmedTitle = title.trim();

    if (amountPaise === 0) {
      showToast.error({ title: 'Type the amount first', footerButtons: 1 });
      return;
    }
    if (trimmedTitle === '') {
      showToast.error({ title: 'Say what it is for', footerButtons: 1 });
      return;
    }
    router.push(
      `/split?title=${encodeURIComponent(trimmedTitle)}&amountPaise=${amountPaise}` as Href,
    );
  };

  return {
    title,
    setTitle,
    displayText: displayTypedAmount(typed),
    pressKey: (key: AmountKey) => setTyped(current => typeAmountKey(current, key)),
    goToSplit,
    cancel: () => router.back(),
  };
}
