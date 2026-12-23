import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TickRow } from '@/library/design/components/rows/TickRow';
import { spacing } from '@/library/design/theme/spacing';

import { useLiveScreen } from './useLiveScreen';

export function LiveScreen() {
  const live = useLiveScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={live.title}
          subtitle={live.subtitle}
          back={{ label: 'Home', onPress: live.goBack }}
        />
      }
      footer={
        live.isSomeoneShopping ? (
          <NestledButton label={`Send it to ${live.shopperName}`} onPress={live.sendToShopper} />
        ) : undefined
      }
    >
      {live.items.map(item => (
        <TickRow
          key={item.id}
          title={item.name}
          subtitle={item.isPicked ? 'In the trolley' : 'Not yet'}
          size="compact"
          checked={item.isPicked}
        />
      ))}
      {live.isSomeoneShopping ? (
        <View style={styles.field}>
          <NestledTextInput
            label={`Add before ${live.shopperName} pays`}
            value={live.typedName}
            onChangeText={live.setTypedName}
            placeholder={`Something for ${live.shopperName} to grab`}
            returnKeyType="send"
            onSubmitEditing={live.sendToShopper}
          />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: {
    marginTop: spacing.large,
  },
});
