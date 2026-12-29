import React from 'react';

import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Sheet } from '@/library/design/components/foundation/Sheet';

import { SettleAgree } from './components/SettleAgree';
import { SettleAsk } from './components/SettleAsk';
import { useSettleScreen } from './useSettleScreen';
import { Paragraph } from '../../components/Paragraph';

const LOADING_SHAPES = [{ width: '100%' as const, height: 150, borderRadius: 8 }];

export function SettleScreen() {
  const settle = useSettleScreen();

  if (!settle.isLoading && settle.mode === 'start') {
    return <SettleAsk {...settle.start} onCancel={settle.goBack} />;
  }

  if (!settle.isLoading && settle.mode === 'agree') {
    return <SettleAgree {...settle.agree} onBack={settle.goBack} />;
  }

  return (
    <Sheet title="Settle up" onLeave={settle.goBack}>
      {settle.isLoading ? (
        <ChromeSkeletonList shapes={LOADING_SHAPES} />
      ) : (
        <Paragraph text="There is nothing to settle right now." />
      )}
    </Sheet>
  );
}
