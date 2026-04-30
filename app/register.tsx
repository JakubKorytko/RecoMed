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

function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const getErrorMessage = (payload: unknown) => {
    if (typeof payload === 'string' && payload.trim()) return payload;

    if (payload && typeof payload === 'object') {
      const entries = Object.entries(payload as Record<string, unknown>);
      const messages = entries
        .map(([field, value]) => {
          if (Array.isArray(value) && value.length > 0) {
            return `${field}: ${value.join(', ')}`;
          }
          if (typeof value === 'string') {
            return field === 'error' ? value : `${field}: ${value}`;
          }
          return null;
        })
        .filter((message): message is string => Boolean(message));

      if (messages.length > 0) {
        return messages.join('\n');
      }
    }

    return 'Could not create account. Please try again.';
  };

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      showModal({
        title: 'Missing fields',
        message: 'Enter username, email, and password.',
        icon: 'alert-circle-outline',
        iconColor: colors.warning,
        buttons: [{ text: 'OK', primary: true }],
      });
      return;
    }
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
      router.replace('/(tabs)');
      setSubmitting(false);
      return;
    }

    showModal({
      title: 'Registration failed',
      message: getErrorMessage(result.error),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: 'OK', primary: true }],
    });
    setSubmitting(false);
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
            Create your account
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
            placeholder="Email"
            placeholderTextColor={colors.text.tertiary}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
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
              void handleRegister();
            }}
            disabled={submitting}
          >
            <Text style={styles.buttonText}>
              {submitting ? 'Creating account...' : 'Create account'}
            </Text>
          </TouchableOpacity>
          <Link href={'/login' as never} asChild>
            <TouchableOpacity>
              <Text style={[styles.link, { color: colors.primary[500] }]}>
                Back to login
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

export default RegisterScreen;
