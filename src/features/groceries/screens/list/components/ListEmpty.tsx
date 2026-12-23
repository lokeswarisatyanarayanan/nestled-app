import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';

interface ListEmptyProps {
  onCheckKitchen: () => void;
}

export function ListEmpty({ onCheckKitchen }: ListEmptyProps) {
  return (
    <MessageBox
      title="The list is empty"
      text="Add something above, or walk round the kitchen and mark what is low."
    >
      <NestledButton
        label="Check the kitchen"
        variant="outlined"
        size="medium"
        onPress={onCheckKitchen}
      />
    </MessageBox>
  );
}
