import React, { useState } from 'react';
import { View } from 'react-native';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI } from '@api';
import Storage from '@src/Storage';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { buildRequiredFieldErrors, isStrongEnough } from '#app/Auth/validation';
import RegisterForm from '#app/Auth/RegisterForm';
import { isDemo } from '@src/utils/featureFlags';
import RecoveryCodeGate from '@src/demo/RecoveryCodeGate';
import { demoErrorMessage, registerDemo } from '@src/demo/session';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import isThrottled from '@src/utils/isThrottled';
import type { RegisterFieldErrors } from '#app/Auth/RegisterForm/types';

function RegisterScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const [recoveryCode, setRecoveryCode] = useState<string | null>(null);

  const toUserFieldLabel = (field: string) => {
    if (field === 'username') return content('common.username');
    if (field === 'email') return content('common.email');
    if (field === 'password') return content('common.password');
    return '';
  };

  const parseServerErrors = (payload: unknown) => {
    const nextFieldErrors: RegisterFieldErrors = {};
    let nextFormError: string | null = null;

    if (typeof payload === 'string' && payload.trim()) {
      nextFormError = payload;
      return { fieldErrors: nextFieldErrors, formError: nextFormError };
    }

    if (isThrottled(payload)) {
      nextFormError = content('login.tooManyAttempts');
    } else if (payload && typeof payload === 'object') {
      const entries = Object.entries(payload as Record<string, unknown>);

      entries.forEach(([field, value]) => {
        const normalizedField =
          field === 'password_confirm' || field === 'passwordConfirm'
            ? 'password'
            : field;

        const getMessage = () => {
          if (Array.isArray(value) && value.length > 0) {
            return value.join(', ');
          }
          if (typeof value === 'string') {
            return value;
          }
          return null;
        };

        const message = getMessage();
        if (!message) return;

        if (
          normalizedField === 'username' ||
          normalizedField === 'email' ||
          normalizedField === 'password'
        ) {
          const key = normalizedField;
          const existing = nextFieldErrors[key];
          if (!existing) {
            nextFieldErrors[key] = message;
            return;
          }
          if (!existing.includes(message)) {
            nextFieldErrors[key] = `${existing} ${message}`;
          }
          return;
        }

        if (!nextFormError) {
          const label = toUserFieldLabel(normalizedField);
          nextFormError = label ? `${label}: ${message}` : message;
          return;
        }
        if (!nextFormError.includes(message)) {
          nextFormError = `${nextFormError}\n${message}`;
        }
      });
    }

    if (
      !nextFieldErrors.username &&
      !nextFieldErrors.email &&
      !nextFieldErrors.password
    ) {
      nextFormError = content('login.couldNotCreateAccount');
    }

    return { fieldErrors: nextFieldErrors, formError: nextFormError };
  };

  const handleRegister = async () => {
    const nextErrors: RegisterFieldErrors = buildRequiredFieldErrors([
      {
        key: 'email',
        value: email,
        message: content('login.emailRequired'),
      },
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
    if (password && !isStrongEnough(password)) {
      nextErrors.password = content('login.passwordRequirements');
    }
    if (password !== passwordConfirm) {
      nextErrors.passwordConfirm = content('login.passwordsDoNotMatch');
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setFormError(null);
    setSubmitting(true);
    if (isDemo()) {
      try {
        const created = await registerDemo({
          username: username.trim(),
          email: email.trim(),
          password,
        });
        setRecoveryCode(created.recoveryCode);
      } catch (error) {
        setFormError(
          demoErrorMessage(error, content) ??
            content('login.couldNotCreateAccount'),
        );
      }
      setSubmitting(false);
      return;
    }
    const result = await callAPI('user$register', {
      params: undefined,
      body: {
        username: username.trim(),
        email: email.trim(),
        password,
        passwordConfirm,
      },
    });
    if (
      result.status === APIStatus.success &&
      result.value &&
      result.value.token
    ) {
      await Storage.removeItem(Storage.keys.authToken);
      router.replace({
        pathname: '/auth/login',
        params: { username: username.trim() },
      });
      setSubmitting(false);
      return;
    }

    const serverErrors = parseServerErrors(result.error);
    setFieldErrors(serverErrors.fieldErrors);
    setFormError(serverErrors.formError);
    setSubmitting(false);
  };

  const changeField =
    (field: keyof RegisterFieldErrors, setValue: (value: string) => void) =>
    (value: string) => {
      setValue(value);
      if (fieldErrors[field]) {
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      }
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
      <View style={{ width: '100%', maxWidth: 440 }}>
        <RecoveryCodeGate framed code={recoveryCode} username={username.trim()}>
          <RegisterForm
            username={username}
            email={email}
            password={password}
            passwordConfirm={passwordConfirm}
            submitting={submitting}
            fieldErrors={fieldErrors}
            formError={formError}
            onUsernameChange={changeField('username', setUsername)}
            onEmailChange={changeField('email', setEmail)}
            onPasswordConfirmChange={changeField(
              'passwordConfirm',
              setPasswordConfirm,
            )}
            onPasswordChange={changeField('password', setPassword)}
            onSubmit={() => {
              void handleRegister();
            }}
          />
        </RecoveryCodeGate>
      </View>
    </KeyboardAwareScrollView>
  );
}

export default RegisterScreen;
