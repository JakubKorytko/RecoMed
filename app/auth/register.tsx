import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { APIStatus, callAPI } from '@api';
import Storage from '@src/Storage';
import AuthPreferencesBar from '@components/AuthPreferencesBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';

function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    username?: string;
    email?: string;
    password?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { content } = useContent();

  const toUserFieldLabel = (field: string) => {
    if (field === 'username') return content('common.username');
    if (field === 'email') return content('common.email');
    if (field === 'password') return content('common.password');
    return '';
  };

  const parseServerErrors = (payload: unknown) => {
    const nextFieldErrors: {
      username?: string;
      email?: string;
      password?: string;
    } = {};
    let nextFormError: string | null = null;

    if (typeof payload === 'string' && payload.trim()) {
      nextFormError = payload;
      return { fieldErrors: nextFieldErrors, formError: nextFormError };
    }

    if (payload && typeof payload === 'object') {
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
    const nextErrors: {
      username?: string;
      email?: string;
      password?: string;
    } = {};
    if (!username.trim()) {
      nextErrors.username = content('login.usernameRequired');
    }
    if (!email.trim()) {
      nextErrors.email = content('login.emailRequired');
    }
    if (!password.trim()) {
      nextErrors.password = content('login.passwordRequired');
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setFormError(null);
    setSubmitting(true);
    const result = await callAPI('user$register', {
      params: undefined,
      body: {
        username: username.trim(),
        email: email.trim(),
        password,
        passwordConfirm: password,
      },
    });
    if (result.status === APIStatus.success && result.value?.token) {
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

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthPreferencesBar />
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          <View style={[styles.logo, { backgroundColor: colors.primary[500] }]}>
            <Ionicons name="medical" size={26} color="#FFFFFF" />
          </View>
          <Text style={[styles.brand, { color: colors.text.primary }]}>
            {values.appName}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            {content('login.createYourAccount')}
          </Text>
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
            onChangeText={(value) => {
              setUsername(value);
              if (fieldErrors.username) {
                setFieldErrors((prev) => ({ ...prev, username: undefined }));
              }
            }}
            autoCapitalize="none"
            autoComplete="username-new"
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
            placeholder={content('common.email')}
            placeholderTextColor={colors.text.tertiary}
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
          />
          {fieldErrors.email ? (
            <Text style={[styles.inlineError, { color: colors.error }]}>
              {fieldErrors.email}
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
            onChangeText={(value) => {
              setPassword(value);
              if (fieldErrors.password) {
                setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="go"
            onSubmitEditing={() => {
              void handleRegister();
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
              void handleRegister();
            }}
            disabled={submitting}
          >
            <Text style={styles.buttonText}>
              {submitting
                ? content('login.creatingAccount')
                : content('login.createAccount')}
            </Text>
          </TouchableOpacity>
          <Link href={'/auth/login'} asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: colors.primary[500] }]}>
                {content('login.backToLogin')}
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Sizes.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 440,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: Sizes.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  brand: {
    ...Typography.headline.md,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body.md,
    textAlign: 'center',
    marginBottom: Sizes.spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  inlineError: {
    ...Typography.body.sm,
    marginTop: -Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  formError: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  button: {
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.md,
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  buttonText: {
    ...Typography.label.lg,
    color: '#FFFFFF',
  },
  link: {
    ...Typography.body.md,
    textAlign: 'center',
  },
});

export default RegisterScreen;
