import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Card from '@components/Card';
import Header from '@components/Header';
import SettingItem from '#app/PrivacySecurity/SettingItem';
import { shouldShowPrivacySecurityPage } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useModal } from '@src/context/ModalContext';
import { useContent } from '@src/context/ContentContext';
import { useAPI } from '@api';

function PrivacySecurityScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();
  const { value: activeSessions } = useAPI('user$getActiveSessions', {
    placeholder: [],
  });
  const showExtendedProfile = shouldShowPrivacySecurityPage();
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowMessages, setAllowMessages] = useState(true);
  const [showActivity, setShowActivity] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleChangePassword = () => {
    showModal({
      title: content('privacyAndSecurity.changePassword'),
      message: content('privacyAndSecurity.changePasswordMessage'),
      icon: 'key-outline',
      buttons: [
        { text: content('privacyAndSecurity.cancel'), style: 'cancel' },
        {
          text: content('privacyAndSecurity.sendLink'),
          primary: true,
          onPress: () =>
            showModal({
              title: content('privacyAndSecurity.emailSent'),
              message: content('privacyAndSecurity.emailSentMessage'),
              icon: 'mail-outline',
              iconColor: colors.success,
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const activeSessionsMessage = activeSessions
    .map((session) => content('privacyAndSecurity.activeSessionsItem', session))
    .join('\n');

  const handleActiveSessions = () => {
    showModal({
      title: content('privacyAndSecurity.activeSessions'),
      message: activeSessionsMessage,
      icon: 'laptop-outline',
      buttons: [
        { text: content('privacyAndSecurity.ok') },
        {
          text: content('privacyAndSecurity.signOutAll'),
          style: 'destructive',
          onPress: () =>
            showModal({
              title: content('privacyAndSecurity.sessionsEnded'),
              message: content('privacyAndSecurity.sessionsEndedMessage'),
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const handleDeleteAccount = () => {
    showModal({
      title: content('privacyAndSecurity.deleteAccountTitle'),
      message: content('privacyAndSecurity.deleteAccountConfirmationMessage'),
      icon: 'warning',
      iconColor: colors.error,
      buttons: [
        { text: content('privacyAndSecurity.cancel'), style: 'cancel' },
        {
          text: content('privacyAndSecurity.deleteAccount'),
          style: 'destructive',
          onPress: () =>
            showModal({
              title: content(
                'privacyAndSecurity.deleteAccountConfirmationTitle',
              ),
              message: content(
                'privacyAndSecurity.deleteAccountConfirmationContact',
              ),
              icon: 'mail-outline',
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const handleToggle = (
    setting: string,
    value: boolean,
    setter: (v: boolean) => void,
  ) => {
    setter(value);
    showModal({
      title: content('privacyAndSecurity.settingUpdated'),
      message: content(
        'privacyAndSecurity.settingUpdatedMessage',
        setting,
        value,
      ),
      icon: value ? 'checkmark-circle' : 'close-circle',
      iconColor: value ? colors.success : colors.neutral[400],
      buttons: [{ text: content('privacyAndSecurity.ok'), primary: true }],
    });
  };

  useEffect(() => {
    if (!showExtendedProfile) {
      router.replace('/(tabs)/profile');
    }
  }, [router, showExtendedProfile]);

  if (!showExtendedProfile) {
    return null;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('privacyAndSecurity.pageTitle')}
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Privacy Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            {content('privacyAndSecurity.privacy')}
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="eye-outline"
              label={content('privacyAndSecurity.showOnlineStatus')}
              description={content(
                'privacyAndSecurity.showOnlineStatusMessage',
              )}
              showArrow={false}
              rightElement={
                <Switch
                  value={showOnlineStatus}
                  onValueChange={(v) =>
                    handleToggle(
                      content('privacyAndSecurity.onlineStatusVisibility'),
                      v,
                      setShowOnlineStatus,
                    )
                  }
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <SettingItem
              icon="chatbubble-ellipses-outline"
              label={content('privacyAndSecurity.allowMessages')}
              description={content('privacyAndSecurity.allowMessagesMessage')}
              showArrow={false}
              rightElement={
                <Switch
                  value={allowMessages}
                  onValueChange={(v) =>
                    handleToggle(
                      content('privacyAndSecurity.directMessages'),
                      v,
                      setAllowMessages,
                    )
                  }
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <SettingItem
              icon="pulse-outline"
              label={content('privacyAndSecurity.showActivity')}
              description={content('privacyAndSecurity.showActivityMessage')}
              showArrow={false}
              rightElement={
                <Switch
                  value={showActivity}
                  onValueChange={(v) =>
                    handleToggle(
                      content('privacyAndSecurity.publicActivity'),
                      v,
                      setShowActivity,
                    )
                  }
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
          </Card>
        </View>

        {/* Security Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            {content('privacyAndSecurity.security')}
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="key-outline"
              label={content('privacyAndSecurity.changePassword')}
              description={content(
                'privacyAndSecurity.changePasswordDescription',
              )}
              onPress={handleChangePassword}
            />
            <SettingItem
              icon="finger-print-outline"
              label={content('privacyAndSecurity.biometricLogin')}
              description={content('privacyAndSecurity.biometricLoginMessage')}
              showArrow={false}
              rightElement={
                <Switch
                  value={biometricEnabled}
                  onValueChange={(v) =>
                    handleToggle(
                      content('privacyAndSecurity.biometricLoginToggle'),
                      v,
                      setBiometricEnabled,
                    )
                  }
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <SettingItem
              icon="phone-portrait-outline"
              label={content('privacyAndSecurity.twoFactorAuthentication')}
              description={content(
                'privacyAndSecurity.twoFactorAuthentication',
              )}
              showArrow={false}
              rightElement={
                <Switch
                  value={twoFactorEnabled}
                  onValueChange={(v) =>
                    handleToggle(
                      content(
                        'privacyAndSecurity.twoFactorAuthenticationToggle',
                      ),
                      v,
                      setTwoFactorEnabled,
                    )
                  }
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <SettingItem
              icon="laptop-outline"
              label={content('privacyAndSecurity.activeSessions')}
              description={content(
                'privacyAndSecurity.activeSessionsDescription',
              )}
              value={content(
                'privacyAndSecurity.activeSessionsValue',
                activeSessions.length,
              )}
              onPress={handleActiveSessions}
            />
          </Card>
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            {content('privacyAndSecurity.dataManagement')}
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="trash-outline"
              label={content('privacyAndSecurity.deleteAccount')}
              description={content('privacyAndSecurity.deleteAccountMessage')}
              onPress={handleDeleteAccount}
              color={colors.error}
            />
          </Card>
        </View>

        {/* Info Card */}
        <Card
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.success + '10',
              borderColor: colors.success + '30',
            },
          ]}
        >
          <View style={styles.infoHeader}>
            <Ionicons
              name="shield-checkmark"
              size={24}
              color={colors.success}
            />
            <Text style={[styles.infoTitle, { color: colors.success }]}>
              {content('privacyAndSecurity.yourDataIsProtected')}
            </Text>
          </View>
          <Text style={[styles.infoText, { color: colors.text.secondary }]}>
            {content('privacyAndSecurity.yourDataIsProtectedMessage')}
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.label.lg,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  infoCard: {
    backgroundColor: Colors.success + '10',
    borderColor: Colors.success + '30',
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  infoTitle: {
    ...Typography.title.sm,
    color: Colors.success,
  },
  infoText: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
});

export default PrivacySecurityScreen;
