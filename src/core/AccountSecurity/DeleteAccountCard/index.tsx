import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';

import Sizes from '@src/theme/sizes';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { toMessage } from '#app/AccountSecurity/helpers';
import { APIStatus, callAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { getRecoveryQuestion } from '@src/demo/session';
import { isDemo } from '@src/utils/featureFlags';
import styles from './styles';
import type {
  DeleteAccountErrors,
  RecoveryQuestion,
} from '#app/AccountSecurity/DeleteAccountCard/types';
import type { ChangeOrDeleteProps } from '#app/AccountSecurity/types';

function DeleteAccountCard({ clearAuthAndGoLogin }: ChangeOrDeleteProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const [deletePassword, setDeletePassword] = useState('');
  const { currentUser } = useDataBank();
  const demo = isDemo();
  const [secret, setSecret] = useState('');
  const [question, setQuestion] = useState<RecoveryQuestion | null>(null);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);
  const [deleteErrors, setDeleteErrors] = useState<DeleteAccountErrors>({});

  // The demo has no mail, so the recovery secret is the second factor.
  useEffect(() => {
    const username = currentUser?.username;
    if (!demo || !username) return;
    void getRecoveryQuestion(username).then(setQuestion);
  }, [demo, currentUser?.username]);

  const parseDeleteAccountErrors = (payload: unknown): DeleteAccountErrors => {
    const nextErrors: DeleteAccountErrors = { formError: null };

    if (typeof payload === 'string' && payload.trim()) {
      nextErrors.formError = payload;
      return nextErrors;
    }

    if (payload && typeof payload === 'object') {
      const entries = Object.entries(payload);
      for (const [field, value] of entries) {
        const message = toMessage(value);
        if (!message) continue;
        if (field === 'password' || field === 'secret') {
          // The demo's only refusal of the secret comes back untranslated.
          nextErrors[field] =
            demo && field === 'secret' ? content('demo.secretWrong') : message;
          continue;
        }
        if (!nextErrors.formError) {
          nextErrors.formError = message;
        }
      }
    }

    if (!nextErrors.password && !nextErrors.secret && !nextErrors.formError) {
      nextErrors.formError = content('common.actionFailedMessage');
    }

    return nextErrors;
  };

  const handleDeleteAccount = async () => {
    const nextErrors: DeleteAccountErrors = { formError: null };
    if (!deletePassword.trim()) {
      nextErrors.password = content('login.passwordRequired');
    }
    if (demo && !secret.trim()) {
      nextErrors.secret = content('demo.secretRequired');
    }
    setDeleteErrors(nextErrors);
    if (nextErrors.password || nextErrors.secret) {
      return;
    }

    setDeleteSubmitting(true);
    const result = await callAPI('user$deleteAccount', {
      params: undefined,
      body: demo
        ? { password: deletePassword, secret }
        : { password: deletePassword },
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
      setSecret('');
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
      <FormField
        label={content('common.currentPassword')}
        value={deletePassword}
        onChangeText={(value) => {
          setDeletePassword(value);
          if (deleteErrors.password) {
            setDeleteErrors((prev) => ({ ...prev, password: undefined }));
          }
        }}
        error={deleteErrors.password}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
      />
      {demo ? (
        <FormField
          label={question?.question ?? content('demo.recoveryCode')}
          hint={
            question?.hint ? content('demo.hint', question.hint) : undefined
          }
          value={secret}
          onChangeText={(value) => {
            setSecret(value);
            if (deleteErrors.secret) {
              setDeleteErrors((prev) => ({ ...prev, secret: undefined }));
            }
          }}
          error={deleteErrors.secret}
          autoCapitalize="none"
          autoCorrect={false}
        />
      ) : null}
      {deleteErrors.formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {deleteErrors.formError}
        </Text>
      ) : null}
      <Interactive
        style={[
          styles.button,
          {
            borderColor: colors.error,
            backgroundColor: withAlpha(colors.error, 'subtle'),
            marginTop: Sizes.spacing.sm,
          },
        ]}
        hoverStyle={{ backgroundColor: withAlpha(colors.error, 'soft') }}
        onPress={() => {
          void handleDeleteAccount();
        }}
        disabled={deleteSubmitting}
      >
        <Text style={[styles.buttonText, { color: colors.error }]}>
          {deleteSubmitting
            ? content('common.submitting')
            : content('privacyAndSecurity.deleteAccount')}
        </Text>
      </Interactive>
    </View>
  );
}

export default DeleteAccountCard;
