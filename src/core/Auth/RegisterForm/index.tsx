import { Link } from 'expo-router';
import React, { useRef } from 'react';
import { Text, View } from 'react-native';
import PasswordRules from '@components/PasswordRules';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import Logo from '@components/Logo';
import styles from './styles';
import type { TextInput } from 'react-native';
import type { RegisterFormProps } from './types';

function RegisterForm({
  username,
  email,
  password,
  passwordConfirm,
  submitting,
  fieldErrors,
  formError,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onPasswordConfirmChange,
  onSubmit,
}: RegisterFormProps) {
  // eslint-disable-next-line no-restricted-syntax -- The keyboard's next key moves focus imperatively
  const emailRef = useRef<TextInput>(null);
  // eslint-disable-next-line no-restricted-syntax -- The keyboard's next key moves focus imperatively
  const passwordRef = useRef<TextInput>(null);
  // eslint-disable-next-line no-restricted-syntax -- The keyboard's next key moves focus imperatively
  const passwordConfirmRef = useRef<TextInput>(null);
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View style={styles.logo}>
        <Logo size={52} />
      </View>
      <Text style={[styles.brand, { color: colors.text.primary }]}>
        {values.appName}
      </Text>
      <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
        {content('login.createYourAccount')}
      </Text>
      <FormField
        label={content('common.username')}
        value={username}
        onChangeText={onUsernameChange}
        autoCapitalize="none"
        autoComplete="username-new"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        error={fieldErrors.username}
      />
      <FormField
        label={content('common.email')}
        inputRef={emailRef}
        value={email}
        onChangeText={onEmailChange}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={fieldErrors.email}
      />
      <FormField
        label={content('common.password')}
        inputRef={passwordRef}
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordConfirmRef.current?.focus()}
        error={fieldErrors.password}
      />
      <PasswordRules password={password} />
      <FormField
        label={content('login.confirmPassword')}
        inputRef={passwordConfirmRef}
        value={passwordConfirm}
        onChangeText={onPasswordConfirmChange}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={() => {
          void onSubmit();
        }}
        error={fieldErrors.passwordConfirm}
      />
      {formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {formError}
        </Text>
      ) : null}
      <Interactive
        style={[
          styles.button,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
        hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'soft') }}
        onPress={() => {
          void onSubmit();
        }}
        disabled={submitting}
      >
        <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
          {submitting
            ? content('login.creatingAccount')
            : content('login.createAccount')}
        </Text>
      </Interactive>
      <Link href={'/auth/login'} asChild>
        <Interactive>
          <Text style={[styles.link, { color: colors.primary[500] }]}>
            {content('login.backToLogin')}
          </Text>
        </Interactive>
      </Link>
    </View>
  );
}

export default RegisterForm;
