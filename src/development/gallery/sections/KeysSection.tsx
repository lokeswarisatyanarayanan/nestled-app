import React, { useState } from 'react';

import { ChromeKeypad, type KeypadKey } from '@/library/design/components/actions/ChromeKeypad';
import { DeckKeys } from '@/library/design/components/actions/DeckKeys';
import { formatRupeeDigits } from '@/library/money/formatMoney';

const MAXIMUM_DIGITS = 7;
const doNothing = () => undefined;

function typeKey(digits: string, key: KeypadKey): string {
  if (key === 'delete') return digits.slice(0, -1);
  if (key === '.' || digits.length >= MAXIMUM_DIGITS) return digits;
  return `${digits}${key}`;
}

export function KeysSection() {
  const [digits, setDigits] = useState('1840');

  return (
    <>
      <DeckKeys
        keys={[
          { label: 'All here', icon: 'play', tone: 'fine', onPress: doNothing },
          { label: 'Skip it', icon: 'next', tone: 'needsYou', onPress: doNothing },
        ]}
      />
      <ChromeKeypad
        label="Total"
        displayText={digits === '' ? '' : `₹${formatRupeeDigits(Number(digits))}`}
        placeholder="₹0"
        onKeyPress={key => setDigits(current => typeKey(current, key))}
      />
    </>
  );
}
