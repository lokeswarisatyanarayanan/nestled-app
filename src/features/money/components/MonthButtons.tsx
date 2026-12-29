import React from 'react';

import { RoundButton } from '@/library/design/components/actions/RoundButton';
import { Stack } from '@/library/design/components/foundation/Stack';

const doNothing = () => undefined;

interface MonthButtonsProps {
  onGoBefore?: () => void;
  onGoAfter?: () => void;
}

export function MonthButtons({ onGoBefore, onGoAfter }: MonthButtonsProps) {
  return (
    <Stack sideBySide>
      <RoundButton
        icon="back"
        accessibilityLabel="Month before"
        onPress={onGoBefore ?? doNothing}
        disabled={!onGoBefore}
      />
      <RoundButton
        icon="forward"
        accessibilityLabel="Month after"
        onPress={onGoAfter ?? doNothing}
        disabled={!onGoAfter}
      />
    </Stack>
  );
}
