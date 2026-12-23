import React, { useState } from 'react';
import { Text } from 'react-native';
import PasswordRules from '@components/PasswordRules';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { APIStatus, callAPI } from '@api';
import { toMessage } from '#app/AccountSecurity/helpers';
import styles from '#app/ResetPassword/styles';
import type { ConfirmErrors, ConfirmResetPasswordProps } from './types';

function ConfirmResetPassword({
  normalizedUid,
  normalizedToken,
}: ConfirmResetPasswordProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [confirmSubmitting, setConfirmSubmitting] = useState(false);
  const [confirmErrors, setConfirmErrors] = useState<ConfirmErrors>({});

  const confirmReset = async () => {
    const nextErrors: ConfirmErrors = { formError: null };
    if (!newPassword.trim()) {
      nextErrors.newPassword = content(
        'common.resetPasswordNewPasswordRequired',
      );
    }
    if (!newPasswordConfirm.trim()) {
      nextErrors.newPasswordConfirm = content(
        'common.resetPasswordConfirmPasswordRequired',
      );
    }
    if (
      newPassword &&
      newPasswordConfirm &&
      newPassword !== newPasswordConfirm
    ) {
      nextErrors.newPasswordConfirm = content(
        'common.resetPasswordPasswordsDoNotMatch',
      );
    }
    setConfirmErrors(nextErrors);
    if (nextErrors.newPassword || nextErrors.newPasswordConfirm) {
      return;
    }

    if (!normalizedUid || !normalizedToken) {
      setConfirmErrors({
        formError: content('common.resetPasswordInvalidLink'),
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
              router.replace('/auth/login');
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
      nextErrorsFromServer.formError = content('common.resetPasswordFailed');
    }
    setConfirmErrors(nextErrorsFromServer);
    setConfirmSubmitting(false);
  };

  return (
    <>
      <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
        {content('common.resetPasswordConfirmTitle')}
      </Text>
      <FormField
        label={content('common.newPassword')}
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
        error={confirmErrors.newPassword}
      />
      <PasswordRules password={newPassword} />
      <FormField
        label={content('common.confirmPassword')}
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
        error={confirmErrors.newPasswordConfirm}
      />
      {confirmErrors.formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {confirmErrors.formError}
        </Text>
      ) : null}
      <Interactive
        style={[
          styles.button,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
        hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'soft') }}
        onPress={() => {
          void confirmReset();
        }}
        disabled={confirmSubmitting}
      >
        <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
          {confirmSubmitting
            ? content('common.submitting')
            : content('common.updatePassword')}
        </Text>
      </Interactive>
    </>
  );
}

export default ConfirmResetPassword;
