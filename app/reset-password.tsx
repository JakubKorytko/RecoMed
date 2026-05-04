import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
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
import Header from '@components/Header';
import { APIStatus, callAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

type ResetPasswordParams = {
  uid?: string | string[];
  token?: string | string[];
};

type RequestErrors = {
  email?: string;
  formError?: string | null;
};

type ConfirmErrors = {
  newPassword?: string;
  newPasswordConfirm?: string;
  formError?: string | null;
};

const getFirstParam = (value: string | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
};

const toMessage = (payload: unknown) => {
  if (typeof payload === 'string' && payload.trim()) {
    return payload;
  }
  if (Array.isArray(payload) && payload.length > 0) {
    return payload.map((entry) => String(entry)).join(', ');
  }
  return null;
};

function ResetPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { uid, token } = useLocalSearchParams<ResetPasswordParams>();

  const normalizedUid = useMemo(() => getFirstParam(uid), [uid]);
  const normalizedToken = useMemo(() => getFirstParam(token), [token]);
  const isConfirmMode = Boolean(normalizedUid && normalizedToken);

  const [email, setEmail] = useState('');
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestErrors, setRequestErrors] = useState<RequestErrors>({});

  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [confirmSubmitting, setConfirmSubmitting] = useState(false);
  const [confirmErrors, setConfirmErrors] = useState<ConfirmErrors>({});

  const requestReset = async () => {
    const nextErrors: RequestErrors = { formError: null };
    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    }
    setRequestErrors(nextErrors);
    if (nextErrors.email) {
      return;
    }

    setRequestSubmitting(true);
    const result = await callAPI('user$resetPasswordRequest', {
      params: undefined,
      body: { email: email.trim() },
    });

    if (result.status === APIStatus.success) {
      showModal({
        title: content('common.resetLinkSentTitle'),
        message: content('common.resetLinkSentMessage'),
        icon: 'mail-outline',
        iconColor: colors.success,
        buttons: [
          {
            text: content('common.ok'),
            primary: true,
            onPress: () => {
              router.replace('/login' as never);
            },
          },
        ],
      });
      setRequestSubmitting(false);
      return;
    }

    const formError =
      typeof result.error === 'string'
        ? result.error
        : 'Could not send reset link. Please try again.';
    setRequestErrors({ formError });
    setRequestSubmitting(false);
  };

  const confirmReset = async () => {
    const nextErrors: ConfirmErrors = { formError: null };
    if (!newPassword.trim()) {
      nextErrors.newPassword = 'New password is required.';
    }
    if (!newPasswordConfirm.trim()) {
      nextErrors.newPasswordConfirm = 'Please confirm your new password.';
    }
    if (
      newPassword &&
      newPasswordConfirm &&
      newPassword !== newPasswordConfirm
    ) {
      nextErrors.newPasswordConfirm = 'Passwords do not match.';
    }
    setConfirmErrors(nextErrors);
    if (nextErrors.newPassword || nextErrors.newPasswordConfirm) {
      return;
    }

    if (!normalizedUid || !normalizedToken) {
      setConfirmErrors({
        formError: 'This password reset link is invalid or has expired.',
      });
      return;
    }

    setConfirmSubmitting(true);
    const result = await callAPI('user$resetPasswordConfirm', {
      params: undefined,
      body: {
        uid: normalizedUid,
        token: normalizedToken,
        newPassword,
        newPasswordConfirm,
      },
    });

    if (result.status === APIStatus.success) {
      showModal({
        title: content('common.passwordChangedTitle'),
        message: content('common.passwordChangedMessage'),
        icon: 'checkmark-circle',
        iconColor: colors.success,
        buttons: [
          {
            text: content('common.ok'),
            primary: true,
            onPress: () => {
              router.replace('/login' as never);
            },
          },
        ],
      });
      setNewPassword('');
      setNewPasswordConfirm('');
      setConfirmSubmitting(false);
      return;
    }

    const nextErrorsFromServer: ConfirmErrors = { formError: null };
    if (result.error && typeof result.error === 'object') {
      const entries = Object.entries(result.error as Record<string, unknown>);
      for (const [field, value] of entries) {
        const message = toMessage(value);
        if (!message) continue;
        if (field === 'newPassword' || field === 'new_password') {
          nextErrorsFromServer.newPassword = message;
          continue;
        }
        if (
          field === 'newPasswordConfirm' ||
          field === 'new_password_confirm' ||
          field === 'passwordConfirm'
        ) {
          nextErrorsFromServer.newPasswordConfirm = message;
          continue;
        }
        if (!nextErrorsFromServer.formError) {
          nextErrorsFromServer.formError = message;
        }
      }
    } else if (typeof result.error === 'string' && result.error.trim()) {
      nextErrorsFromServer.formError = result.error;
    }
    if (
      !nextErrorsFromServer.newPassword &&
      !nextErrorsFromServer.newPasswordConfirm &&
      !nextErrorsFromServer.formError
    ) {
      nextErrorsFromServer.formError =
        'Could not reset the password. Please try again.';
    }
    setConfirmErrors(nextErrorsFromServer);
    setConfirmSubmitting(false);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={
          isConfirmMode
            ? content('common.resetPasswordConfirmTitle')
            : content('common.resetPasswordTitle')
        }
        showBack
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          {isConfirmMode ? (
            <>
              <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                {content('common.resetPasswordConfirmTitle')}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    color: colors.text.primary,
                    borderColor: colors.border.default,
                  },
                ]}
                placeholder={content('common.newPassword')}
                placeholderTextColor={colors.text.tertiary}
                value={newPassword}
                onChangeText={(value) => {
                  setNewPassword(value);
                  if (confirmErrors.newPassword) {
                    setConfirmErrors((prev) => ({
                      ...prev,
                      newPassword: undefined,
                    }));
                  }
                }}
                secureTextEntry
                autoComplete="new-password"
                textContentType="newPassword"
              />
              {confirmErrors.newPassword ? (
                <Text style={[styles.inlineError, { color: colors.error }]}>
                  {confirmErrors.newPassword}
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
                placeholder={content('common.confirmPassword')}
                placeholderTextColor={colors.text.tertiary}
                value={newPasswordConfirm}
                onChangeText={(value) => {
                  setNewPasswordConfirm(value);
                  if (confirmErrors.newPasswordConfirm) {
                    setConfirmErrors((prev) => ({
                      ...prev,
                      newPasswordConfirm: undefined,
                    }));
                  }
                }}
                secureTextEntry
                autoComplete="new-password"
                textContentType="newPassword"
              />
              {confirmErrors.newPasswordConfirm ? (
                <Text style={[styles.inlineError, { color: colors.error }]}>
                  {confirmErrors.newPasswordConfirm}
                </Text>
              ) : null}
              {confirmErrors.formError ? (
                <Text style={[styles.formError, { color: colors.error }]}>
                  {confirmErrors.formError}
                </Text>
              ) : null}
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.primary[500] },
                ]}
                onPress={() => {
                  void confirmReset();
                }}
                disabled={confirmSubmitting}
              >
                <Text style={styles.buttonText}>
                  {confirmSubmitting
                    ? content('common.submitting')
                    : content('common.updatePassword')}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                {content('common.resetPasswordMessage')}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    color: colors.text.primary,
                    borderColor: colors.border.default,
                  },
                ]}
                placeholder={content('common.emailAddress')}
                placeholderTextColor={colors.text.tertiary}
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (requestErrors.email) {
                    setRequestErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
              />
              {requestErrors.email ? (
                <Text style={[styles.inlineError, { color: colors.error }]}>
                  {requestErrors.email}
                </Text>
              ) : null}
              {requestErrors.formError ? (
                <Text style={[styles.formError, { color: colors.error }]}>
                  {requestErrors.formError}
                </Text>
              ) : null}
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.primary[500] },
                ]}
                onPress={() => {
                  void requestReset();
                }}
                disabled={requestSubmitting}
              >
                <Text style={styles.buttonText}>
                  {requestSubmitting
                    ? content('common.submitting')
                    : content('common.sendResetLink')}
                </Text>
              </TouchableOpacity>
            </>
          )}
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
  },
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
  },
  subtitle: {
    ...Typography.body.md,
    textAlign: 'center',
    marginBottom: Sizes.spacing.lg,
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
  },
  buttonText: {
    ...Typography.label.lg,
    color: '#FFFFFF',
  },
});

export default ResetPasswordScreen;
