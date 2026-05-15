import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity } from 'react-native';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { APIStatus, callAPI } from '@api';
import styles from '#app/ResetPassword/styles';
import type { RequestErrors } from './types';

function SendResetPasswordLink() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const [email, setEmail] = useState('');
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestErrors, setRequestErrors] = useState<RequestErrors>({});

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
              router.replace('/auth/login');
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

  return (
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
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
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
  );
}

export default SendResetPasswordLink;
