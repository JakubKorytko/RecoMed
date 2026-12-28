import React, { useState } from 'react';
import { View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import ApiStatusView from '@components/ApiStatusView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import { APIStatus, callAPI, useAPI } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import VerificationContent from './Content';
import styles from './styles';
import type { APITypes } from '@api';

function VerificationScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    value: verification,
    status,
    revalidate,
  } = useAPI('user$getVerification', { placeholder: { status: 'none' } });

  const submit = async (submission: APITypes.User.VerificationSubmission) => {
    setSubmitting(true);
    setFormError(null);
    const result = await callAPI('user$submitVerification', {
      params: undefined,
      body: submission,
    });
    setSubmitting(false);
    if (result.status !== APIStatus.success) {
      setFormError(content('verification.submitFailed'));
      return;
    }
    await revalidate();
  };

  const cancel = async () => {
    setSubmitting(true);
    await callAPI('user$cancelVerification', {
      params: undefined,
      body: undefined,
    });
    await revalidate();
    setSubmitting(false);
  };

  return (
    <FormKeyboardRoot
      style={{ flex: 1, backgroundColor: colors.background.primary }}
    >
      <Header
        title={content('verification.pageTitle')}
        showBack
        onBack={() => router.back()}
      />
      <KeyboardAwareScrollView
        bottomOffset={24}
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.content,
          isWide ? styles.contentWide : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <ApiStatusView
          status={status}
          placeholderItemStyle={{ minHeight: 160, borderRadius: 18 }}
        >
          <View style={{ gap: 16 }}>
            <VerificationContent
              key={`${verification.status}-${String(verification.date)}`}
              verification={verification}
              submitting={submitting}
              formError={formError}
              onCancel={() => {
                void cancel();
              }}
              onSubmit={(submission) => {
                void submit(submission);
              }}
            />
          </View>
        </ApiStatusView>
      </KeyboardAwareScrollView>
    </FormKeyboardRoot>
  );
}

export default VerificationScreen;
