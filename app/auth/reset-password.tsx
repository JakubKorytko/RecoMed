import { useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Header from '@components/Header';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import SendResetPasswordLink from '#app/ResetPassword/SendResetPasswordLink';
import ConfirmResetPassword from '#app/ResetPassword/ConfirmResetPassword';

type ResetPasswordParams = {
  uid?: string | string[];
  token?: string | string[];
};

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

  const normalizedUid = useMemo(() => getFirstParam(uid), [uid]);
  const normalizedToken = useMemo(() => getFirstParam(token), [token]);
  const isConfirmMode = Boolean(normalizedUid && normalizedToken);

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
            <ConfirmResetPassword
              normalizedUid={normalizedUid}
              normalizedToken={normalizedToken}
            />
          ) : (
            <SendResetPasswordLink />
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
