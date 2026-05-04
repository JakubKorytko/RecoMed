import { useRouter } from 'expo-router';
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
import Header from '@components/Header';
import { APIStatus, callAPI } from '@api';
import Storage from '@src/Storage';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

type ChangePasswordErrors = {
  currentPassword?: string;
  newPassword?: string;
  newPasswordConfirm?: string;
  formError?: string | null;
};

type DeleteAccountErrors = {
  password?: string;
  formError?: string | null;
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

function AccountSecurityScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { refreshCurrentUser } = useDataBank();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [changeSubmitting, setChangeSubmitting] = useState(false);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);
  const [changeErrors, setChangeErrors] = useState<ChangePasswordErrors>({});
  const [deleteErrors, setDeleteErrors] = useState<DeleteAccountErrors>({});

  const clearAuthAndGoLogin = async () => {
    await Storage.removeItem(Storage.keys.authToken);
    await refreshCurrentUser();
    router.replace('/login' as never);
  };

  const parseChangePasswordErrors = (
    payload: unknown,
  ): ChangePasswordErrors => {
    const nextErrors: ChangePasswordErrors = { formError: null };

    if (typeof payload === 'string' && payload.trim()) {
      nextErrors.formError = payload;
      return nextErrors;
    }

    if (payload && typeof payload === 'object') {
      const entries = Object.entries(payload as Record<string, unknown>);
      for (const [field, value] of entries) {
        const message = toMessage(value);
        if (!message) continue;
        if (field === 'currentPassword' || field === 'current_password') {
          nextErrors.currentPassword = message;
          continue;
        }
        if (field === 'newPassword' || field === 'new_password') {
          nextErrors.newPassword = message;
          continue;
        }
        if (
          field === 'newPasswordConfirm' ||
          field === 'new_password_confirm' ||
          field === 'passwordConfirm'
        ) {
          nextErrors.newPasswordConfirm = message;
          continue;
        }
        if (!nextErrors.formError) {
          nextErrors.formError = message;
        }
      }
    }

    if (
      !nextErrors.currentPassword &&
      !nextErrors.newPassword &&
      !nextErrors.newPasswordConfirm &&
      !nextErrors.formError
    ) {
      nextErrors.formError = 'Could not change password. Please try again.';
    }

    return nextErrors;
  };

  const parseDeleteAccountErrors = (payload: unknown): DeleteAccountErrors => {
    const nextErrors: DeleteAccountErrors = { formError: null };

    if (typeof payload === 'string' && payload.trim()) {
      nextErrors.formError = payload;
      return nextErrors;
    }

    if (payload && typeof payload === 'object') {
      const entries = Object.entries(payload as Record<string, unknown>);
      for (const [field, value] of entries) {
        const message = toMessage(value);
        if (!message) continue;
        if (field === 'password') {
          nextErrors.password = message;
          continue;
        }
        if (!nextErrors.formError) {
          nextErrors.formError = message;
        }
      }
    }

    if (!nextErrors.password && !nextErrors.formError) {
      nextErrors.formError = 'Could not delete the account. Please try again.';
    }

    return nextErrors;
  };

  const handleChangePassword = async () => {
    const nextErrors: ChangePasswordErrors = { formError: null };
    if (!currentPassword.trim()) {
      nextErrors.currentPassword = 'Current password is required.';
    }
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
    setChangeErrors(nextErrors);
    if (
      nextErrors.currentPassword ||
      nextErrors.newPassword ||
      nextErrors.newPasswordConfirm
    ) {
      return;
    }

    setChangeSubmitting(true);
    const result = await callAPI('user$changePassword', {
      params: undefined,
      body: {
        currentPassword: currentPassword.trim(),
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
              void clearAuthAndGoLogin();
            },
          },
        ],
      });
      setCurrentPassword('');
      setNewPassword('');
      setNewPasswordConfirm('');
      setChangeSubmitting(false);
      return;
    }

    setChangeErrors(parseChangePasswordErrors(result.error));
    setChangeSubmitting(false);
  };

  const handleDeleteAccount = async () => {
    const nextErrors: DeleteAccountErrors = { formError: null };
    if (!deletePassword.trim()) {
      nextErrors.password = 'Password is required.';
    }
    setDeleteErrors(nextErrors);
    if (nextErrors.password) {
      return;
    }

    setDeleteSubmitting(true);
    const result = await callAPI('user$deleteAccount', {
      params: undefined,
      body: { password: deletePassword },
    });

    if (result.status === APIStatus.success) {
      showModal({
        title: content('common.accountDeletedTitle'),
        message: content('common.accountDeletedMessage'),
        icon: 'trash',
        iconColor: colors.error,
        buttons: [
          {
            text: content('common.ok'),
            primary: true,
            onPress: () => {
              void clearAuthAndGoLogin();
            },
          },
        ],
      });
      setDeletePassword('');
      setDeleteSubmitting(false);
      return;
    }

    setDeleteErrors(parseDeleteAccountErrors(result.error));
    setDeleteSubmitting(false);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header title={content('common.accountSecurity')} showBack />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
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
          <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
            {content('privacyAndSecurity.changePassword')}
          </Text>
          <Text
            style={[styles.cardDescription, { color: colors.text.secondary }]}
          >
            {content('privacyAndSecurity.changePasswordDescription')}
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text.primary,
                borderColor: colors.border.default,
              },
            ]}
            placeholder={content('common.currentPassword')}
            placeholderTextColor={colors.text.tertiary}
            value={currentPassword}
            onChangeText={(value) => {
              setCurrentPassword(value);
              if (changeErrors.currentPassword) {
                setChangeErrors((prev) => ({
                  ...prev,
                  currentPassword: undefined,
                }));
              }
            }}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
          />
          {changeErrors.currentPassword ? (
            <Text style={[styles.inlineError, { color: colors.error }]}>
              {changeErrors.currentPassword}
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
            placeholder={content('common.newPassword')}
            placeholderTextColor={colors.text.tertiary}
            value={newPassword}
            onChangeText={(value) => {
              setNewPassword(value);
              if (changeErrors.newPassword) {
                setChangeErrors((prev) => ({
                  ...prev,
                  newPassword: undefined,
                }));
              }
            }}
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
          />
          {changeErrors.newPassword ? (
            <Text style={[styles.inlineError, { color: colors.error }]}>
              {changeErrors.newPassword}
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
              if (changeErrors.newPasswordConfirm) {
                setChangeErrors((prev) => ({
                  ...prev,
                  newPasswordConfirm: undefined,
                }));
              }
            }}
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
          />
          {changeErrors.newPasswordConfirm ? (
            <Text style={[styles.inlineError, { color: colors.error }]}>
              {changeErrors.newPasswordConfirm}
            </Text>
          ) : null}
          {changeErrors.formError ? (
            <Text style={[styles.formError, { color: colors.error }]}>
              {changeErrors.formError}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary[500] }]}
            onPress={() => {
              void handleChangePassword();
            }}
            disabled={changeSubmitting}
          >
            <Text style={styles.buttonText}>
              {changeSubmitting
                ? content('common.submitting')
                : content('common.updatePassword')}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.card,
            styles.dangerCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
            {content('privacyAndSecurity.deleteAccount')}
          </Text>
          <Text
            style={[styles.cardDescription, { color: colors.text.secondary }]}
          >
            {content('privacyAndSecurity.deleteAccountMessage')}
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text.primary,
                borderColor: colors.border.default,
              },
            ]}
            placeholder={content('common.currentPassword')}
            placeholderTextColor={colors.text.tertiary}
            value={deletePassword}
            onChangeText={(value) => {
              setDeletePassword(value);
              if (deleteErrors.password) {
                setDeleteErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
          />
          {deleteErrors.password ? (
            <Text style={[styles.inlineError, { color: colors.error }]}>
              {deleteErrors.password}
            </Text>
          ) : null}
          {deleteErrors.formError ? (
            <Text style={[styles.formError, { color: colors.error }]}>
              {deleteErrors.formError}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: colors.error, marginTop: Sizes.spacing.sm },
            ]}
            onPress={() => {
              void handleDeleteAccount();
            }}
            disabled={deleteSubmitting}
          >
            <Text style={styles.buttonText}>
              {deleteSubmitting
                ? content('common.submitting')
                : content('privacyAndSecurity.deleteAccount')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xl,
  },
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
  },
  dangerCard: {
    marginBottom: Sizes.spacing.md,
  },
  cardTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.xs,
  },
  cardDescription: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.md,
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

export default AccountSecurityScreen;
