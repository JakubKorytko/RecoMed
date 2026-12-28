import React from 'react';
import { StyleSheet, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import Storage from '@src/Storage';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import ChangePasswordCard from '#app/AccountSecurity/ChangePasswordCard';
import DeleteAccountCard from '#app/AccountSecurity/DeleteAccountCard';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';

function AccountSecurityScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { refreshCurrentUser } = useDataBank();

  const clearAuthAndGoLogin = async () => {
    await Storage.removeItem(Storage.keys.authToken);
    await refreshCurrentUser();
    router.replace('/auth/login');
  };

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={content('common.accountSecurity')} showBack />
      {isWide ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, styles.wideContent]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.wideRow}>
            <View style={styles.wideCell}>
              <ChangePasswordCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
            </View>
            <View style={styles.wideCell}>
              <DeleteAccountCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
            </View>
          </View>
        </ScrollView>
      ) : (
        <KeyboardAwareScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          // Room for the button under the last field.
          bottomOffset={96}
        >
          <ChangePasswordCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
          <DeleteAccountCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
        </KeyboardAwareScrollView>
      )}
    </FormKeyboardRoot>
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
  wideContent: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
  },
  wideRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
    alignItems: 'flex-start',
  },
  wideCell: {
    flex: 1,
    minWidth: 0,
  },
});

export default AccountSecurityScreen;
