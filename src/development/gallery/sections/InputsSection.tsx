import React, { useState } from 'react';

import { CassetteTape } from '@/library/design/components/boxes/CassetteTape';
import { AddField } from '@/library/design/components/inputs/AddField';
import { AddSearchField } from '@/library/design/components/inputs/AddSearchField';
import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { CodeField } from '@/library/design/components/inputs/CodeField';
import { LevelPill } from '@/library/design/components/inputs/LevelPill';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { QuantityStepper } from '@/library/design/components/inputs/QuantityStepper';
import { SegmentedTabs } from '@/library/design/components/inputs/SegmentedTabs';

import type { GallerySectionProps } from '../galleryTypes';

const CODE_CHARACTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 6;

const CHOICES = [
  { key: 'half', title: 'Half each', subtitle: 'You both owe the same' },
  { key: 'mine', title: 'Only mine', subtitle: 'Dev owes nothing' },
  { key: 'theirs', title: 'Only theirs', subtitle: 'Dev owes all of it' },
];

export function InputsSection({ componentState }: GallerySectionProps) {
  const [email, setEmail] = useState('mara@example.com');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('TAPE');
  const [choice, setChoice] = useState('half');
  const [item, setItem] = useState('Milk');
  const [quantity, setQuantity] = useState(2);
  const [view, setView] = useState<'list' | 'kitchen'>('list');
  const [note, setNote] = useState('We need milk');
  const [passwordIsHidden, setPasswordIsHidden] = useState(true);
  const hasError = componentState === 'error';
  const isDisabled = componentState === 'disabled' || componentState === 'loading';

  return (
    <>
      <AddField label="Add to the list" onPress={() => undefined} />
      <AddSearchField
        label="Add to the list"
        value={item}
        placeholder="Milk, anything"
        leaveWord="Cancel"
        onChangeText={setItem}
        onSubmit={() => setItem('')}
        onLeave={() => setItem('')}
      />
      <QuantityStepper
        label="Buy"
        valueText={`${quantity} packets`}
        value={quantity}
        canGoLower={quantity > 1}
        onLess={() => setQuantity(current => current - 1)}
        onMore={() => setQuantity(current => current + 1)}
      />
      <SegmentedTabs
        tabs={[
          { key: 'list', label: 'To get' },
          { key: 'kitchen', label: 'Kitchen' },
        ]}
        value={view}
        onChange={setView}
      />
      <LevelPill label="Low" tone="low" />
      <CassetteTape
        text={note}
        onChangeText={setNote}
        maximumLength={40}
        placeholder="Write on the label"
      />
      <NestledTextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        editable={!isDisabled}
        isConfirmed={!hasError}
        errorMessage={hasError ? 'That email is not finished' : null}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <NestledTextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        editable={!isDisabled}
        placeholder="8 or more characters"
        secureTextEntry={passwordIsHidden}
        errorMessage={hasError ? 'That password is not right' : null}
        sideAction={{
          label: passwordIsHidden ? 'Show' : 'Hide',
          accessibilityLabel: passwordIsHidden ? 'Show password' : 'Hide password',
          onPress: () => setPasswordIsHidden(current => !current),
        }}
      />
      <CodeField
        label="House code"
        value={code}
        onChangeText={setCode}
        length={CODE_LENGTH}
        allowedCharacters={CODE_CHARACTERS}
        errorMessage={hasError ? 'No house has that code' : null}
      />
      <ChoiceList
        label="Who is it for"
        choices={CHOICES}
        selectedKey={choice}
        onSelect={setChoice}
      />
    </>
  );
}
