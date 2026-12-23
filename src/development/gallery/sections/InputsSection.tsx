import React, { useState } from 'react';

import { ChoiceList } from '@/library/design/components/inputs/ChoiceList';
import { CodeField } from '@/library/design/components/inputs/CodeField';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';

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
  const [passwordIsHidden, setPasswordIsHidden] = useState(true);
  const hasError = componentState === 'error';
  const isDisabled = componentState === 'disabled' || componentState === 'loading';

  return (
    <>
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
