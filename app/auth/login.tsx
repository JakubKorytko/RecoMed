import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { APIStatus, callAPI } from '@api';
import AuthPreferencesBar from '@components/AuthPreferencesBar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { buildRequiredFieldErrors } from '#app/Auth/validation';
import LoginForm from '#app/Auth/LoginForm';
import type { LoginFieldErrors } from '#app/Auth/LoginForm/types';
import type { LoginParams } from '#app/Auth/types';

function LoginScreen() {
  const { username: usernameFromParams } = useLocalSearchParams<LoginParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [username, setUsername] = useState(usernameFromParams ?? '');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const getErrorMessage = (payload: unknown) => {
    if (typeof payload === 'string' && payload.trim()) return payload;
    if (payload && typeof payload === 'object') {
      const knownPayload = payload as Record<string, unknown>;
      const errorMessage = knownPayload.error;
      if (typeof errorMessage === 'string' && errorMessage.trim()) {
        if (knownPayload.code === 'account_banned') {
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
          return content('login.yourAccountIsBanned', reason, until);
        }
        return errorMessage;
      }
    }

    return content('login.couldNotSignIn');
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
    try {
      const result = await callAPI('user$login', {
        params: undefined,
        body: { username: username.trim(), password },
      });
      if (result.status === APIStatus.success && result.value?.token) {
        router.replace('/(tabs)');
        return;
      }
      setFormError(getErrorMessage(result.error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[{ flex: 1, backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 16,
          justifyContent: 'center',
          alignItems: 'center',
        }}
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
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default LoginScreen;
