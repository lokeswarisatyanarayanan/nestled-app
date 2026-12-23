import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { Stack } from '@/library/design/components/foundation/Stack';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useMonthScreen } from './useMonthScreen';
import { Paragraph } from '../../components/Paragraph';

export function MonthScreen() {
  const month = useMonthScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={month.isSettingUp ? 'What does a month cost?' : 'Your month'}
          step={month.isSettingUp ? 'Step 2 of 3' : undefined}
          subtitle={month.isSettingUp ? 'Only you two see this.' : undefined}
          back={{ label: 'Back', onPress: month.done }}
        />
      }
      mainButton={
        month.isSettingUp ? (
          <>
            <NestledButton label="Next, pick your regulars" onPress={month.pickRegulars} />
            <NestledButton label="Do this later" variant="outlined" onPress={month.pickRegulars} />
          </>
        ) : (
          <NestledButton label="Done" onPress={month.done} />
        )
      }
    >
      <NestledTextInput
        label="The whole house, each month"
        value={month.budget}
        onChangeText={month.changeBudget}
        onBlur={month.saveBudget}
        onSubmitEditing={month.saveBudget}
        placeholder="₹ your own number"
        keyboardType="number-pad"
        returnKeyType="done"
      />
      <Stack gap="none">
        <SectionHeading text="Where it goes" />
        {month.rows.map(({ key, ...row }) => (
          <ListRow key={key} {...row} showsMore />
        ))}
        <ListRow title="Add a part" showsPlus onPress={month.addPart} />
      </Stack>
      {month.note?.isError ? <ErrorNote text={month.note.text} /> : null}
      {month.note && !month.note.isError ? <Paragraph text={month.note.text} /> : null}
    </Screen>
  );
}
