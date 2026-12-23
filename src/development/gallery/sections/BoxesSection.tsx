import React from 'react';
import { StyleSheet, View } from 'react-native';

import { CassetteTape } from '@/library/design/components/boxes/CassetteTape';
import { MessageBox, type MessageBoxTone } from '@/library/design/components/boxes/MessageBox';
import { StatBox } from '@/library/design/components/boxes/StatBox';
import { Face } from '@/library/design/components/foundation/Face';
import { spacing } from '@/library/design/theme/spacing';
import { formatMoney } from '@/library/money/formatMoney';

const TONES: MessageBoxTone[] = ['outline', 'soft', 'ink', 'needsYou', 'needsYouOutline'];
const doNothing = () => undefined;

export function BoxesSection() {
  return (
    <>
      <View style={styles.row}>
        <StatBox number="4" label="on the list" onPress={doNothing} />
        <StatBox number="2" label="running low" tone="needsYou" onPress={doNothing} />
      </View>
      <View style={styles.row}>
        <Face initial="M" tone="blush" />
        <Face initial="D" tone="ink" />
        <Face initial="?" tone="empty" outlined />
      </View>
      <CassetteTape text="Back by 7. Dinner is on me" />
      <CassetteTape text="Plumber comes Saturday at ten, be in" showsSlash={false} />
      <CassetteTape text="" placeholder="None yet" showsSlash={false} />
      <MessageBox
        tone="goodToKnow"
        title="No signal"
        text="Keep going. It is saved on this phone."
      />
      {TONES.map(tone => (
        <MessageBox
          key={tone}
          tone={tone}
          title="Dev owes you"
          number={formatMoney(92025)}
          text="Half of the groceries from Saturday."
        />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
  },
});
