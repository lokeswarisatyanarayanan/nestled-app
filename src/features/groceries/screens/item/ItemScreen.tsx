import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { QuantityStepper } from '@/library/design/components/inputs/QuantityStepper';

import { useItemScreen } from './useItemScreen';

const MEMO_MAXIMUM_LENGTH = 40;

export function ItemScreen() {
  const item = useItemScreen();

  if (!item.isOnList) {
    return (
      <Sheet
        title={item.title}
        onLeave={item.leave}
        mainButton={<NestledButton label="Done" onPress={item.leave} />}
      >
        {item.isLoading ? null : (
          <NestledText variant="body">This is not on the list any more.</NestledText>
        )}
      </Sheet>
    );
  }

  return (
    <Sheet
      title={item.title}
      onLeave={item.leave}
      hasTyped={item.hasTyped}
      mainButton={
        <>
          <NestledButton label="Done" onPress={item.done} />
          <NestledButton
            label="Take it off the list"
            variant="danger"
            size="small"
            onPress={item.takeOffTheList}
          />
        </>
      }
    >
      <Section>
        <QuantityStepper
          label="Buy"
          valueText={item.quantityText}
          value={item.quantity}
          canGoLower={item.canBuyFewer}
          onLess={item.buyFewer}
          onMore={item.buyMore}
        />
      </Section>
      <NestledTextInput
        label="Which one?"
        value={item.memo}
        onChangeText={item.setMemo}
        placeholder="Blue packet, 500 ml"
        maxLength={MEMO_MAXIMUM_LENGTH}
        returnKeyType="done"
      />
    </Sheet>
  );
}
