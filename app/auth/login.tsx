import { Link, useLocalSearchParams, useRouter } from 'expo-router';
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
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import AuthPreferencesBar from '@components/AuthPreferencesBar';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import values from '@src/values';

type LoginParams = {
  username?: string;
};

function LoginScreen() {
  const { username: usernameFromParams } = useLocalSearchParams<LoginParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [username, setUsername] = useState(usernameFromParams ?? '');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    username?: string;
    password?: string;
  }>({});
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
    const nextErrors: { username?: string; password?: string } = {};
    if (!username.trim()) {
      nextErrors.username = content('login.usernameRequired');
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
            {content('login.signInToContinue')}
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
            onChangeText={(value) => {
              setPassword(value);
              if (fieldErrors.password) {
                setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="go"
            onSubmitEditing={() => {
              void handleLogin();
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
              void handleLogin();
            }}
            disabled={submitting}
          >
            <Text style={styles.buttonText}>
              {submitting
                ? content('login.signingIn')
                : content('login.signIn')}
            </Text>
          </TouchableOpacity>
          <Link href={'/auth/register'} asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: colors.primary[500] }]}>
                {content('login.createAccount')}
              </Text>
            </TouchableOpacity>
          </Link>
          <Link href={'/auth/reset-password'} asChild>
            <TouchableOpacity style={styles.secondaryLinkButton}>
              <Text style={[styles.link, { color: colors.primary[500] }]}>
                {content('common.forgotPassword')}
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
  secondaryLinkButton: {
    marginTop: Sizes.spacing.sm,
  },
});

export default LoginScreen;
