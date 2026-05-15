import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  KeyboardAvoidingView,
  keyboardAvoidingBehavior,
} from '@src/utils/keyboardAvoiding';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import Storage from '@src/Storage';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Card from '@components/Card';
import Sizes from '@src/theme/sizes';
import ChangePasswordCard from '#app/AccountSecurity/ChangePasswordCard';
import DeleteAccountCard from '#app/AccountSecurity/DeleteAccountCard';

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
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={keyboardAvoidingBehavior}
    >
      <Header title={content('common.accountSecurity')} showBack />
      {isWide ? (
        <View style={styles.widePage}>
          <View style={styles.wideBody}>
            <View style={styles.wideLayout}>
              <View style={styles.wideSidebar}>
                <Card
                  style={[
                    styles.summaryCard,
                    { backgroundColor: colors.background.secondary },
                  ]}
                >
                  <View style={styles.summaryHeader}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={24}
                      color={colors.primary[500]}
                    />
                    <Text
                      style={[
                        styles.summaryTitle,
                        { color: colors.text.primary },
                      ]}
                    >
                      {content('common.accountSecurity')}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.summaryText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {content('privacyAndSecurity.changePasswordDescription')}
                  </Text>
                  <View style={styles.summaryList}>
                    <Text
                      style={[
                        styles.summaryItem,
                        { color: colors.text.tertiary },
                      ]}
                    >
                      {content('privacyAndSecurity.changePassword')}
                    </Text>
                    <Text
                      style={[
                        styles.summaryItem,
                        { color: colors.text.tertiary },
                      ]}
                    >
                      {content('privacyAndSecurity.deleteAccount')}
                    </Text>
                  </View>
                </Card>
              </View>

              <ScrollView
                style={styles.wideMainScroll}
                contentContainerStyle={styles.wideMainScrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                <View style={styles.wideMain}>
                  <ChangePasswordCard
                    clearAuthAndGoLogin={clearAuthAndGoLogin}
                  />
                  <DeleteAccountCard
                    clearAuthAndGoLogin={clearAuthAndGoLogin}
                  />
                </View>
              </ScrollView>
            </View>
          </View>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ChangePasswordCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
          <DeleteAccountCard clearAuthAndGoLogin={clearAuthAndGoLogin} />
        </ScrollView>
      )}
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
  widePage: {
    flex: 1,
  },
  wideBody: {
    flex: 1,
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
  },
  wideLayout: {
    flex: 1,
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    minHeight: 0,
    alignItems: 'stretch',
  },
  wideSidebar: {
    flexBasis: 340,
    flexShrink: 0,
    flexGrow: 0,
    alignSelf: 'flex-start',
  },
  summaryCard: {
    gap: Sizes.spacing.md,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  summaryText: {
    lineHeight: 20,
  },
  summaryList: {
    gap: Sizes.spacing.xs,
  },
  summaryItem: {
    fontSize: 13,
  },
  wideMainScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.xl,
  },
  wideMain: {
    maxWidth: 760,
    width: '100%',
    gap: Sizes.spacing.lg,
  },
});

export default AccountSecurityScreen;
