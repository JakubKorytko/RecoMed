import React from 'react';
import { Text, View } from 'react-native';
import Switch from '@components/Switch';
import { useAppRouter } from '@navigation';
import Card from '@components/Card';
import DemoPanel from '@src/demo/DemoPanel';
import MenuItem from '#app/Profile/MenuItem';
import DevSettings from '#app/Development/DevSettings';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import {
  isDemo,
  shouldShowAccountSecurityCopiedItems,
  shouldShowPrivacySecurityPage,
  shouldShowPushNotifications,
  shouldShowVerificationSection,
} from '@src/utils/featureFlags';
import { canAccessModerationPanel } from '@src/utils/moderationAccess';
import values from '@src/values';
import styles from './styles';
import type { ProfileMenuProps } from './types';

function ProfileMenuCompact({
  notificationsEnabled,
  selectedLanguage,
  currentUserRole,
  onNotificationsToggle,
  onDarkModeToggle,
  onLanguageSelect,
  onVerification,
  onChangePassword,
  onDeleteAccount,
  onDataProtectionInfo,
  onSignOut,
  showFooter = true,
}: ProfileMenuProps) {
  const router = useAppRouter();
  const { isDarkMode, colors } = useTheme();
  const { content, contentGroup } = useContent();
  const menuLabels = contentGroup('profile.menuItems');
  const sectionLabels = contentGroup('profile.sections');
  const showVerificationSection = shouldShowVerificationSection();
  const showPrivacySecurityPage = shouldShowPrivacySecurityPage();
  const showAccountSecurityCopiedItems = shouldShowAccountSecurityCopiedItems();
  const isReviewer = canAccessModerationPanel(currentUserRole);

  return (
    <>
      {isDemo() ? <DemoPanel /> : null}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.account}
        </Text>
        <Card style={styles.card}>
          <MenuItem
            icon="person-outline"
            label={menuLabels.editProfile}
            onPress={() => router.push('/settings/edit-profile')}
          />
          {showVerificationSection ? (
            <MenuItem
              icon="shield-checkmark-outline"
              label={menuLabels.verification}
              value={content('profile.verified')}
              onPress={onVerification}
            />
          ) : null}
          {showPrivacySecurityPage ? (
            <MenuItem
              icon="lock-closed-outline"
              label={menuLabels.privacyAndSecurity}
              onPress={() => router.push('/settings/privacy-security')}
            />
          ) : null}
          <MenuItem
            icon="ban-outline"
            label={menuLabels.blockedUsers}
            onPress={() => router.push('/settings/blocked-users')}
          />
          {showAccountSecurityCopiedItems ? (
            <>
              <MenuItem
                icon="key-outline"
                label={menuLabels.changePassword}
                onPress={onChangePassword}
              />
              <MenuItem
                icon="trash-outline"
                label={menuLabels.deleteAccount}
                onPress={onDeleteAccount}
              />
              <MenuItem
                icon="shield-outline"
                label={menuLabels.dataProtectionInfo}
                onPress={onDataProtectionInfo}
              />
            </>
          ) : null}
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.preferences}
        </Text>
        <Card style={styles.card}>
          {shouldShowPushNotifications() && (
            <MenuItem
              icon="notifications-outline"
              label={menuLabels.notifications}
              onPress={() => {}}
              showArrow={false}
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={onNotificationsToggle}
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
          )}
          <MenuItem
            icon="moon-outline"
            label={menuLabels.darkMode}
            onPress={onDarkModeToggle}
            showArrow={false}
            rightElement={
              <Switch
                value={isDarkMode}
                onValueChange={onDarkModeToggle}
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
          <MenuItem
            icon="language-outline"
            label={menuLabels.language}
            value={values.languages[selectedLanguage]}
            onPress={onLanguageSelect}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.support}
        </Text>
        <Card style={styles.card}>
          <MenuItem
            icon="help-circle-outline"
            label={menuLabels.helpCenter}
            onPress={() => router.push('/support/help-center')}
          />
          {isReviewer ? (
            <MenuItem
              icon="shield-checkmark-outline"
              label={menuLabels.moderationPanel}
              onPress={() => router.push('/admin/moderation')}
            />
          ) : null}
          <MenuItem
            icon="document-text-outline"
            label={menuLabels.termsOfService}
            onPress={() => router.push('/settings/terms-of-service')}
          />
          <MenuItem
            icon="shield-outline"
            label={menuLabels.privacyPolicy}
            onPress={() => router.push('/settings/privacy-policy')}
          />
          <MenuItem
            icon="information-circle-outline"
            label={menuLabels.aboutRecoMed}
            value={content('profile.version')}
            onPress={() => router.push('/support/about')}
          />
        </Card>
      </View>

      {values.env === 'development' && <DevSettings />}

      <View style={styles.section}>
        <Card style={styles.card}>
          <MenuItem
            icon="log-out-outline"
            label={menuLabels.signOut}
            onPress={onSignOut}
            showArrow={false}
            color={colors.error}
          />
        </Card>
      </View>

      {showFooter ? (
        <Text style={[styles.footer, { color: colors.text.tertiary }]}>
          {content('profile.footer')}
        </Text>
      ) : null}
    </>
  );
}

export default ProfileMenuCompact;
