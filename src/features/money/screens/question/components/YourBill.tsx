import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { MoneyEntry } from '../../../domain/moneyEntry';
import { useYourBill } from '../useYourBill';

export function YourBill({ entry }: { entry: MoneyEntry }) {
  const bill = useYourBill(entry);

  return (
    <Sheet
      title="Your bill"
      subtitle={bill.subtitle}
      onLeave={bill.cancel}
      hasTyped={bill.hasTyped}
      fillsThePage
      mainButton={
        <>
          <NestledButton label="Save changes" onPress={bill.saveChanges} />
          <NestledButton label="Delete this bill" variant="danger" onPress={bill.deleteBill} />
        </>
      }
    >
      {bill.asked ? (
        <MessageBox title={bill.asked.title} text={bill.asked.text} tone="soft">
          <NestledButton
            label="It is right"
            variant="outlined"
            size="medium"
            onPress={bill.asked.itIsRight}
          />
        </MessageBox>
      ) : null}
      <NestledTextInput
        label="What for"
        value={bill.title}
        onChangeText={bill.setTitle}
        maxLength={80}
      />
      <NestledTextInput
        label="Amount"
        value={bill.amount}
        onChangeText={bill.setAmount}
        placeholder="₹"
        keyboardType="number-pad"
        errorMessage={bill.amountError}
      />
      <Section title="Between you">
        <ListRow title="Split" value={bill.splitWords} size="compact" />
      </Section>
    </Sheet>
  );
}
