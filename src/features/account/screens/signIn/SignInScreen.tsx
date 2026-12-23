import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { spacing } from '@/library/design/theme/spacing';

import { useSignInScreen } from './useSignInScreen';

export function SignInScreen() {
  const form = useSignInScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={form.copy.title}
          titleSize="medium"
          subtitle={form.copy.subtitle}
          back={{ label: 'Back', onPress: form.goBack }}
        />
      }
      footer={
        <>
          <NestledButton label={form.copy.submit} loading={form.isBusy} onPress={form.submit} />
          <NestledButton
            label={form.copy.switchMode}
            variant="outlined"
            disabled={form.isBusy}
            onPress={form.switchMode}
          />
        </>
      }
    >
      <View style={styles.fields}>
        {form.isSigningUp ? (
          <NestledTextInput
            label="Your name"
            value={form.name}
            onChangeText={form.changeName}
            placeholder="What the other person calls you"
            errorMessage={form.nameError}
            autoCapitalize="words"
            autoComplete="given-name"
            textContentType="givenName"
            returnKeyType="next"
          />
        ) : null}
        <NestledTextInput
          label="Email"
          value={form.email}
          onChangeText={form.changeEmail}
          placeholder="you@example.com"
          errorMessage={form.emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
        />
        <NestledTextInput
          label="Password"
          value={form.password}
          onChangeText={form.changePassword}
          placeholder={form.copy.passwordHint}
          errorMessage={form.passwordError}
          secureTextEntry={!form.passwordIsShown}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={form.isSigningUp ? 'new-password' : 'current-password'}
          textContentType={form.isSigningUp ? 'newPassword' : 'password'}
          returnKeyType="go"
          onSubmitEditing={form.submit}
          sideAction={{
            label: form.passwordIsShown ? 'Hide' : 'Show',
            accessibilityLabel: form.passwordIsShown ? 'Hide password' : 'Show password',
            onPress: form.togglePasswordIsShown,
          }}
        />
        {form.isSigningUp ? null : (
          <NestledButton
            label="Forgot password"
            variant="danger"
            style={styles.reset}
            onPress={form.sendReset}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  fields: {
    paddingBottom: spacing.large,
  },
  reset: {
    marginTop: spacing.small,
  },
});
