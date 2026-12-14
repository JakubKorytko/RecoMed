import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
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
import styles from './styles';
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
        style={[styles.logo, { backgroundColor: colors.primary[500] }]}
        disabled={values.env !== 'development'}
        onLongPress={values.env === 'development' ? openDevSettings : undefined}
        delayLongPress={500}
      >
        <Ionicons name="medical" size={26} color="#FFFFFF" />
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
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.username')}
        placeholderTextColor={colors.text.tertiary}
        value={username}
        onChangeText={onUsernameChange}
        autoCapitalize="none"
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
      />
      {fieldErrors.username ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {fieldErrors.username}
        </Text>
      ) : null}
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.password')}
        placeholderTextColor={colors.text.tertiary}
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => {
          void onSubmit();
        }}
      />
      {fieldErrors.password ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {fieldErrors.password}
        </Text>
      ) : null}
      {formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {formError}
        </Text>
      ) : null}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        onPress={() => {
          void onSubmit();
        }}
        disabled={submitting}
      >
        <Text style={styles.buttonText}>
          {submitting ? content('login.signingIn') : content('login.signIn')}
        </Text>
      </TouchableOpacity>
      {registrationEnabled ? (
        <Link href={'/auth/register'} asChild>
          <TouchableOpacity>
            <Text style={[styles.link, { color: colors.primary[500] }]}>
              {content('login.createAccount')}
            </Text>
          </TouchableOpacity>
        </Link>
      ) : null}
      {passwordResetEnabled ? (
        <Link href={'/auth/reset-password'} asChild>
          <TouchableOpacity style={styles.secondaryLinkButton}>
            <Text style={[styles.link, { color: colors.primary[500] }]}>
              {content('common.forgotPassword')}
            </Text>
          </TouchableOpacity>
        </Link>
      ) : null}
    </View>
  );
}

export default LoginForm;
