import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { spacing } from '@/library/design/theme/spacing';

import { useSweepScreen } from './useSweepScreen';
import { KitchenLevelRow } from '../../components/KitchenLevelRow';
import { LevelPickerHeader } from '../../components/LevelPicker';
import { QuietNote } from '../../components/QuietNote';

export function SweepScreen() {
  const sweep = useSweepScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={sweep.title}
          back={{ label: 'List', onPress: sweep.goBack }}
          action={{ label: sweep.editLabel, onPress: sweep.toggleEditing }}
        />
      }
      footer={<NestledButton label={sweep.finishLabel} onPress={sweep.finish} />}
    >
      {sweep.items.length === 0 ? (
        <QuietNote text="Nothing tracked yet. Add what you two keep around." />
      ) : null}
      {sweep.items.length > 0 && !sweep.isEditing ? <LevelPickerHeader /> : null}
      {sweep.items.map(item => (
        <KitchenLevelRow
          key={item.id}
          name={item.name}
          level={item.level}
          onChangeLevel={level => sweep.setLevel(item.id, level)}
          onRemove={sweep.isEditing ? () => sweep.removeItem(item) : undefined}
        />
      ))}
      <View style={styles.trackButton}>
        <NestledButton
          label="Track something else"
          variant="outlined"
          size="medium"
          onPress={sweep.trackSomethingElse}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  trackButton: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
