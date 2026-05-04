import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import Sizes from '@src/theme/sizes';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { toMessage } from '#app/AccountSecurity/helpers';
import { APIStatus, callAPI } from '@api';
import styles from './styles';
import type { DeleteAccountErrors } from '#app/AccountSecurity/DeleteAccountCard/types';
import type { ChangeOrDeleteProps } from '#app/AccountSecurity/types';

function DeleteAccountCard({ clearAuthAndGoLogin }: ChangeOrDeleteProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const [deletePassword, setDeletePassword] = useState('');
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);
  const [deleteErrors, setDeleteErrors] = useState<DeleteAccountErrors>({});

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
      <Text style={[styles.cardDescription, { color: colors.text.secondary }]}>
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
  );
}

export default DeleteAccountCard;
