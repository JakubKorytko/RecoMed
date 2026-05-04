import { useRouter } from 'expo-router';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '@components/Header';
import Storage from '@src/Storage';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import ChangePasswordCard from '#app/AccountSecurity/ChangePasswordCard';
import DeleteAccountCard from '#app/AccountSecurity/DeleteAccountCard';

function AccountSecurityScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { refreshCurrentUser } = useDataBank();

  const clearAuthAndGoLogin = async () => {
    await Storage.removeItem(Storage.keys.authToken);
    await refreshCurrentUser();
    router.replace('/login' as never);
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
        <ChangePasswordCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
        <DeleteAccountCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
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
});

export default AccountSecurityScreen;
