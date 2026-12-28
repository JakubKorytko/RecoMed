import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { APIStatus, callAPI, AuthSession } from '@api';
import AuthPreferencesBar from '@components/AuthPreferencesBar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { buildRequiredFieldErrors } from '#app/Auth/validation';
import LoginForm from '#app/Auth/LoginForm';
import { useDataBank } from '@src/context/DataBankContext';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import isThrottled from '@src/utils/isThrottled';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import type { LoginFieldErrors } from '#app/Auth/LoginForm/types';
import type { LoginParams } from '#app/Auth/types';

function LoginScreen() {
  const { username: usernameFromParams } = useLocalSearchParams<LoginParams>();
  const { refreshCurrentUser } = useDataBank();
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const [username, setUsername] = useState(usernameFromParams ?? '');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const getErrorMessage = (payload: unknown) => {
    if (typeof payload === 'string' && payload.trim()) return payload;
    if (!payload || typeof payload !== 'object') {
      return content('login.couldNotSignIn');
    }
    const knownPayload = payload as Record<string, unknown>;
    if (isThrottled(knownPayload)) return content('login.tooManyAttempts');
    const errorMessage = knownPayload.error;
    if (typeof errorMessage !== 'string' || !errorMessage.trim()) {
      return content('login.couldNotSignIn');
    }
    if (knownPayload.code !== 'account_banned') {
      return errorMessage;
    }
    const banPayload =
      knownPayload.ban && typeof knownPayload.ban === 'object'
        ? (knownPayload.ban as Record<string, unknown>)
        : null;
    const reason =
      typeof banPayload?.reason === 'string' ? banPayload.reason : '';
    const until =
      typeof banPayload?.banned_until === 'string'
        ? banPayload.banned_until
        : '';
    const permanent = banPayload?.is_permanent === true;
    if (permanent) {
      return content('login.yourAccountIsPermanentlyBanned', reason);
    }
    return content(
      'login.yourAccountIsBanned',
      reason,
      until && formatDateAndTime(until, 'date', locale),
    );
  };

  const handleLogin = async () => {
    const nextErrors: LoginFieldErrors = buildRequiredFieldErrors([
      {
        key: 'username',
        value: username,
        message: content('login.usernameRequired'),
      },
      {
        key: 'password',
        value: password,
        message: content('login.passwordRequired'),
      },
    ]);
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setFormError(null);
    setSubmitting(true);
    const result = await callAPI('user$login', {
      params: undefined,
      body: { username: username.trim(), password },
    });
    const loginSucceeded =
      result.status === APIStatus.success &&
      result.value !== null &&
      Boolean(result.value.token);
    if (loginSucceeded && result.value) {
      await AuthSession.persistAuthToken(result.value.token);
      // Loading the user makes AuthGate redirect. A second router.replace here would hang Android.
      await refreshCurrentUser();
      setSubmitting(false);
      return;
    }
    setFormError(getErrorMessage(result.error));
    setSubmitting(false);
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: colors.background.primary }}
      contentContainerStyle={{
        flexGrow: 1,
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      keyboardShouldPersistTaps="handled"
      bottomOffset={16}
    >
      <AuthPreferencesBar />
      <View style={{ width: '100%', maxWidth: 440 }}>
        <LoginForm
          username={username}
          password={password}
          submitting={submitting}
          fieldErrors={fieldErrors}
          formError={formError}
          onUsernameChange={(value) => {
            setUsername(value);
            if (fieldErrors.username) {
              setFieldErrors((prev) => ({ ...prev, username: undefined }));
            }
          }}
          onPasswordChange={(value) => {
            setPassword(value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          onSubmit={() => {
            void handleLogin();
          }}
        />
      </View>
    </KeyboardAwareScrollView>
  );
}

export default LoginScreen;
