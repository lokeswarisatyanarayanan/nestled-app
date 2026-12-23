import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { QuantityStepper } from '@/library/design/components/inputs/QuantityStepper';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useItemScreen } from './useItemScreen';
import { AtHomeRow } from '../../components/AtHomeRow';

const MEMO_MAXIMUM_LENGTH = 40;

export function ItemScreen() {
  const item = useItemScreen();

  if (!item.isOnList) {
    return (
      <Screen
        header={<ScreenHeader title={item.title} back={{ label: 'List', onPress: item.goBack }} />}
        mainButton={<NestledButton label="Done" onPress={item.goBack} />}
      >
        {item.isLoading ? null : (
          <NestledText variant="body">This is not on the list any more.</NestledText>
        )}
      </Screen>
    );
  }

  return (
    <Screen
      header={<ScreenHeader title={item.title} back={{ label: 'List', onPress: item.goBack }} />}
      mainButton={
        <>
          <NestledButton label="Done" onPress={item.done} />
          <NestledButton
            label="Take it off the list"
            variant="danger"
            size="medium"
            onPress={item.takeOffTheList}
          />
        </>
      }
    >
      <QuantityStepper
        label="Buy"
        valueText={item.quantityText}
        canGoLower={item.canBuyFewer}
        onLess={item.buyFewer}
        onMore={item.buyMore}
      />
      <Stack gap="together">
        <NestledTextInput
          label="Which one?"
          value={item.memo}
          onChangeText={item.setMemo}
          onBlur={item.saveMemo}
          placeholder="Blue packet, 500 ml"
          maxLength={MEMO_MAXIMUM_LENGTH}
          returnKeyType="done"
        />
        <AtHomeRow
          label="At home it is"
          itemName={item.title}
          level={item.level}
          onChange={item.setLevel}
        />
      </Stack>
    </Screen>
  );
}
