import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Switch from '@components/Switch';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import SettingItem from '#app/PrivacySecurity/SettingItem';
import SecuritySettings from '#app/PrivacySecurity/SecuritySettings';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PrivacySecurityContentProps } from './types';

function PrivacySecurityContent({
  showOnlineStatus,
  allowMessages,
  showActivity,
  handleToggle,
  setShowOnlineStatus,
  setAllowMessages,
  setShowActivity,
  handleDeleteAccount,
}: PrivacySecurityContentProps) {
  const { colors, isDarkMode } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const privacySection = (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
        {content('privacyAndSecurity.privacy')}
      </Text>
      <Card style={styles.sectionCard}>
        <SettingItem
          icon="eye-outline"
          label={content('privacyAndSecurity.showOnlineStatus')}
          description={content('privacyAndSecurity.showOnlineStatusMessage')}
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
              thumbColor={isDarkMode ? colors.text.primary : colors.neutral[50]}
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
              thumbColor={isDarkMode ? colors.text.primary : colors.neutral[50]}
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
              thumbColor={isDarkMode ? colors.text.primary : colors.neutral[50]}
            />
          }
        />
      </Card>
    </View>
  );

  const securitySection = <SecuritySettings handleToggle={handleToggle} />;

  const dataSection = (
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
  );

  const infoBanner = (
    <Card
      style={[
        styles.infoCard,
        {
          backgroundColor: withAlpha(colors.success, 'subtle'),
          borderColor: withAlpha(colors.success, 'strong'),
        },
      ]}
    >
      <View style={styles.infoHeader}>
        <Ionicons name="shield-checkmark" size={24} color={colors.success} />
        <Text style={[styles.infoTitle, { color: colors.success }]}>
          {content('privacyAndSecurity.yourDataIsProtected')}
        </Text>
      </View>
      <Text style={[styles.infoText, { color: colors.text.secondary }]}>
        {content('privacyAndSecurity.yourDataIsProtectedMessage')}
      </Text>
    </Card>
  );

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.scrollContent,
        isWide ? styles.scrollContentWide : null,
      ]}
    >
      {isWide ? (
        <View style={styles.wideRow}>
          <View style={styles.wideCol}>
            {privacySection}
            {dataSection}
          </View>
          <View style={styles.wideCol}>{securitySection}</View>
        </View>
      ) : (
        <>
          {privacySection}
          {securitySection}
          {dataSection}
        </>
      )}
      {infoBanner}
    </ScrollView>
  );
}

export default PrivacySecurityContent;
