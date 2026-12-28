import { Link } from 'expo-router';
import React, { useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import {
  isDemo,
  isPasswordResetEnabled,
  isRegistrationEnabled,
} from '@src/utils/featureFlags';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import DemoButtons from '@src/demo/DemoButtons';
import Logo from '@components/Logo';
import styles from './styles';
import type { TextInput } from 'react-native';
import type { LoginFormProps } from './types';

function LoginForm({
  username,
  password,
  submitting,
  fieldErrors,
  formError,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
}: LoginFormProps) {
  // eslint-disable-next-line no-restricted-syntax -- The keyboard's next key moves focus imperatively
  const passwordRef = useRef<TextInput>(null);
  const { colors } = useTheme();
  const { content } = useContent();
  const openDevSettings = useDevSettingsModal();
  const registrationEnabled = isRegistrationEnabled();
  const passwordResetEnabled = isPasswordResetEnabled();
  const showInviteOnlyCopy = !registrationEnabled && !passwordResetEnabled;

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
      <Pressable
        style={styles.logo}
        disabled={values.env !== 'development'}
        onLongPress={values.env === 'development' ? openDevSettings : undefined}
        delayLongPress={500}
      >
        <Logo size={52} />
      </Pressable>
      <Text style={[styles.brand, { color: colors.text.primary }]}>
        {values.appName}
      </Text>
      <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
        {showInviteOnlyCopy
          ? content('login.signInInviteOnly')
          : content('login.signInToContinue')}
      </Text>
      {isDemo() ? <DemoButtons /> : null}
      <FormField
        label={content('common.username')}
        value={username}
        onChangeText={onUsernameChange}
        autoCapitalize="none"
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={fieldErrors.username}
      />
      <FormField
        label={content('common.password')}
        inputRef={passwordRef}
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => {
          void onSubmit();
        }}
        error={fieldErrors.password}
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
          {submitting ? content('login.signingIn') : content('login.signIn')}
        </Text>
      </Interactive>
      {registrationEnabled ? (
        <Link href={'/auth/register'} asChild>
          <Interactive>
            <Text style={[styles.link, { color: colors.primary[500] }]}>
              {content('login.createAccount')}
            </Text>
          </Interactive>
        </Link>
      ) : null}
      {passwordResetEnabled ? (
        <Link href={'/auth/reset-password'} asChild>
          <Interactive style={styles.secondaryLinkButton}>
            <Text style={[styles.link, { color: colors.primary[500] }]}>
              {content('common.forgotPassword')}
            </Text>
          </Interactive>
        </Link>
      ) : null}
    </View>
  );
}

export default LoginForm;
