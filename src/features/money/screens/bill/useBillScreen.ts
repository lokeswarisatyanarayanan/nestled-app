import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { haptics } from '@/library/haptics/haptics';

import {
  displayTypedAmount,
  paiseFromTyped,
  typeAmountKey,
  type AmountKey,
} from '../../domain/amountTyping';

const TITLE_MISSING = 'Say what it is for';
const AMOUNT_MISSING = 'Type the amount first';

type BillMistake = 'title' | 'amount';

export function useBillScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [typed, setTyped] = useState('');
  const [mistake, setMistake] = useState<BillMistake | null>(null);

  const refuse = (found: BillMistake) => {
    haptics.error();
    setMistake(found);
  };

  const goToSplit = () => {
    const amountPaise = paiseFromTyped(typed);
    const trimmedTitle = title.trim();

    if (trimmedTitle === '') return refuse('title');
    if (amountPaise === 0) return refuse('amount');
    router.push(
      `/split?title=${encodeURIComponent(trimmedTitle)}&amountPaise=${amountPaise}` as Href,
    );
  };

  return {
    title,
    setTitle: (text: string) => {
      setTitle(text);
      if (mistake === 'title') setMistake(null);
    },
    titleError: mistake === 'title' ? TITLE_MISSING : null,
    amountError: mistake === 'amount' ? AMOUNT_MISSING : null,
    displayText: displayTypedAmount(typed),
    pressKey: (key: AmountKey) => {
      setTyped(current => typeAmountKey(current, key));
      if (mistake === 'amount') setMistake(null);
    },
    goToSplit,
    hasTyped: title.trim() !== '' || typed !== '',
    cancel: () => router.back(),
  };
}
