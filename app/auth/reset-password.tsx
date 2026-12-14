import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { isDemo } from '@src/utils/featureFlags';
import DemoResetPassword from '@src/demo/DemoResetPassword';
import SendResetPasswordLink from '#app/ResetPassword/SendResetPasswordLink';
import ConfirmResetPassword from '#app/ResetPassword/ConfirmResetPassword';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import type { ResetPasswordParams } from '#app/ResetPassword/types';

const getFirstParam = (value: string | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
};

function ResetPasswordScreen() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { uid, token } = useLocalSearchParams<ResetPasswordParams>();

  const normalizedUid = getFirstParam(uid);
  const normalizedToken = getFirstParam(token);
  const isConfirmMode = Boolean(normalizedUid && normalizedToken);

  const mailForm = isConfirmMode ? (
    <ConfirmResetPassword
      normalizedUid={normalizedUid}
      normalizedToken={normalizedToken}
    />
  ) : (
    <SendResetPasswordLink />
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={
          isConfirmMode
            ? content('common.resetPasswordConfirmTitle')
            : content('common.resetPasswordTitle')
        }
        showBack
      />
      <KeyboardAwareScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        bottomOffset={16}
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
          {isDemo() ? <DemoResetPassword /> : mailForm}
        </View>
      </KeyboardAwareScrollView>
    </View>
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
});

export default ResetPasswordScreen;
