import React, { useState } from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { APIStatus, callAPI } from '@api';
import { toMessage } from '#app/AccountSecurity/helpers';
import { isStrongEnough } from '#app/Auth/validation';
import ChangePasswordForm from './ChangePasswordForm';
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
      const entries = Object.entries(payload);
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
      nextErrors.formError = content('privacyAndSecurity.changePasswordFailed');
    }

    return nextErrors;
  };

  const handleChangePassword = async () => {
    const nextErrors: ChangePasswordErrors = { formError: null };
    if (!currentPassword.trim()) {
      nextErrors.currentPassword = content(
        'privacyAndSecurity.changePasswordCurrentPasswordRequired',
      );
    }
    if (!newPassword.trim()) {
      nextErrors.newPassword = content(
        'privacyAndSecurity.changePasswordNewPasswordRequired',
      );
    }
    if (newPassword.trim() && !isStrongEnough(newPassword)) {
      nextErrors.newPassword = content('login.passwordRequirements');
    }
    if (!newPasswordConfirm.trim()) {
      nextErrors.newPasswordConfirm = content(
        'privacyAndSecurity.changePasswordConfirmPasswordRequired',
      );
    }
    if (
      newPassword &&
      newPasswordConfirm &&
      newPassword !== newPasswordConfirm
    ) {
      nextErrors.newPasswordConfirm = content(
        'privacyAndSecurity.changePasswordPasswordsDoNotMatch',
      );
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
    <ChangePasswordForm
      currentPassword={currentPassword}
      newPassword={newPassword}
      newPasswordConfirm={newPasswordConfirm}
      changeSubmitting={changeSubmitting}
      changeErrors={changeErrors}
      onCurrentPasswordChange={(value) => {
        setCurrentPassword(value);
        if (changeErrors.currentPassword) {
          setChangeErrors((prev) => ({
            ...prev,
            currentPassword: undefined,
          }));
        }
      }}
      onNewPasswordChange={(value) => {
        setNewPassword(value);
        if (changeErrors.newPassword) {
          setChangeErrors((prev) => ({
            ...prev,
            newPassword: undefined,
          }));
        }
      }}
      onNewPasswordConfirmChange={(value) => {
        setNewPasswordConfirm(value);
        if (changeErrors.newPasswordConfirm) {
          setChangeErrors((prev) => ({
            ...prev,
            newPasswordConfirm: undefined,
          }));
        }
      }}
      onSubmit={handleChangePassword}
    />
  );
}

export default ChangePasswordCard;
