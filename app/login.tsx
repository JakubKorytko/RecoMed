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
import { useTheme } from '@src/context/ThemeContext';
import { useModal } from '@src/context/ModalContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const getErrorMessage = (payload: unknown) => {
    if (typeof payload === 'string' && payload.trim()) return payload;
    if (payload && typeof payload === 'object') {
      const knownPayload = payload as Record<string, unknown>;
      const errorMessage = knownPayload.error;
      if (typeof errorMessage === 'string' && errorMessage.trim()) {
        return errorMessage;
      }
    }

    return 'Could not sign in. Check credentials and try again.';
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      showModal({
        title: 'Missing credentials',
        message: 'Enter both username and password.',
        icon: 'alert-circle-outline',
        iconColor: colors.warning,
        buttons: [{ text: 'OK', primary: true }],
      });
      return;
    }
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
      showModal({
        title: 'Login failed',
        message: getErrorMessage(result.error),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: 'OK', primary: true }],
      });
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
            RecoMed
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            Sign in to continue
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text.primary,
                borderColor: colors.border.default,
              },
            ]}
            placeholder="Username"
            placeholderTextColor={colors.text.tertiary}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text.primary,
                borderColor: colors.border.default,
              },
            ]}
            placeholder="Password"
            placeholderTextColor={colors.text.tertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary[500] }]}
            onPress={() => {
              void handleLogin();
            }}
            disabled={submitting}
          >
            <Text style={styles.buttonText}>
              {submitting ? 'Signing in...' : 'Sign in'}
            </Text>
          </TouchableOpacity>
          <Link href={'/register' as never} asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: colors.primary[500] }]}>
                Create account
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

export default LoginScreen;
