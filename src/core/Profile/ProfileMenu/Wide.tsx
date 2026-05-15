import React from 'react';
import { Switch, Text, View } from 'react-native';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import MenuItem from '#app/Profile/MenuItem';
import DevSettings from '#app/Development/DevSettings';
import {
  shouldShowAccountSecurityCopiedItems,
  shouldShowPrivacySecurityPage,
  shouldShowPushNotifications,
  shouldShowVerificationSection,
} from '@src/utils/featureFlags';
import { canAccessModerationPanel } from '@src/utils/moderationAccess';
import values from '@src/values';
import styles from './styles';
import type { ProfileMenuProps } from './types';

function ProfileMenuWide({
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
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.account}
        </Text>
        <View style={styles.sectionGridWide}>
          <MenuItem
            icon="person-outline"
            label={menuLabels.editProfile}
            onPress={() => router.push('/settings/edit-profile')}
            wideLayout
          />
          {showVerificationSection ? (
            <MenuItem
              icon="shield-checkmark-outline"
              label={menuLabels.verification}
              value={content('profile.verified')}
              onPress={onVerification}
              wideLayout
            />
          ) : null}
          {showPrivacySecurityPage ? (
            <MenuItem
              icon="lock-closed-outline"
              label={menuLabels.privacyAndSecurity}
              onPress={() => router.push('/settings/privacy-security')}
              wideLayout
            />
          ) : null}
          <MenuItem
            icon="ban-outline"
            label={menuLabels.blockedUsers}
            onPress={() => router.push('/settings/blocked-users')}
            wideLayout
          />
          {showAccountSecurityCopiedItems ? (
            <>
              <MenuItem
                icon="key-outline"
                label={menuLabels.changePassword}
                onPress={onChangePassword}
                wideLayout
              />
              <MenuItem
                icon="trash-outline"
                label={menuLabels.deleteAccount}
                onPress={onDeleteAccount}
                wideLayout
              />
              <MenuItem
                icon="shield-outline"
                label={menuLabels.dataProtectionInfo}
                onPress={onDataProtectionInfo}
                wideLayout
              />
            </>
          ) : null}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.preferences}
        </Text>
        <View style={styles.sectionGridWide}>
          {shouldShowPushNotifications() && (
            <MenuItem
              icon="notifications-outline"
              label={menuLabels.notifications}
              onPress={() => {}}
              showArrow={false}
              wideLayout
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
            wideLayout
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
            wideLayout
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {sectionLabels.support}
        </Text>
        <View style={styles.sectionGridWide}>
          <MenuItem
            icon="help-circle-outline"
            label={menuLabels.helpCenter}
            onPress={() => router.push('/support/help-center')}
            wideLayout
          />
          {isReviewer ? (
            <MenuItem
              icon="shield-checkmark-outline"
              label={menuLabels.moderationPanel}
              onPress={() => router.push('/admin/moderation')}
              wideLayout
            />
          ) : null}
          <MenuItem
            icon="document-text-outline"
            label={menuLabels.termsOfService}
            onPress={() => router.push('/settings/terms-of-service')}
            wideLayout
          />
          <MenuItem
            icon="shield-outline"
            label={menuLabels.privacyPolicy}
            onPress={() => router.push('/settings/privacy-policy')}
            wideLayout
          />
          <MenuItem
            icon="information-circle-outline"
            label={menuLabels.aboutRecoMed}
            value={content('profile.version')}
            onPress={() => router.push('/support/about')}
            wideLayout
          />
        </View>
      </View>

      {values.env === 'development' && <DevSettings isWideLayout />}

      <View style={styles.section}>
        <MenuItem
          icon="log-out-outline"
          label={menuLabels.signOut}
          onPress={onSignOut}
          showArrow={false}
          color={colors.error}
          wideLayout
        />
      </View>

      {showFooter ? (
        <Text style={[styles.footer, { color: colors.text.tertiary }]}>
          {content('profile.footer')}
        </Text>
      ) : null}
    </>
  );
}

export default ProfileMenuWide;
