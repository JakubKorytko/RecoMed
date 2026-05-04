import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { APIStatus, callAPI } from '@api';
import { toMessage } from '#app/AccountSecurity/helpers';
import styles from './styles';
import type { ChangePasswordErrors } from '#app/AccountSecurity/ChangePasswordCard/types';
import type { ChangeOrDeleteProps } from '#app/AccountSecurity/types';

function ChangePasswordCard({ clearAuthAndGoLogin }: ChangeOrDeleteProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [changeSubmitting, setChangeSubmitting] = useState(false);
  const [changeErrors, setChangeErrors] = useState<ChangePasswordErrors>({});
  const [currentPassword, setCurrentPassword] = useState('');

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
      <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
        {content('privacyAndSecurity.changePassword')}
      </Text>
      <Text style={[styles.cardDescription, { color: colors.text.secondary }]}>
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
  );
}

export default ChangePasswordCard;
