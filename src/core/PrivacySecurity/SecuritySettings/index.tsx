import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Switch from '@components/Switch';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useAPI } from '@api';
import Card from '@components/Card';
import SettingItem from '#app/PrivacySecurity/SettingItem';
import styles from './styles';
import type { SecuritySettingsProps } from '#app/PrivacySecurity/types';

function SecuritySettings({ handleToggle }: SecuritySettingsProps) {
  const { colors, isDarkMode } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const { value: activeSessions } = useAPI('user$getActiveSessions', {
    placeholder: [],
  });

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

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
        {content('privacyAndSecurity.security')}
      </Text>
      <Card style={styles.sectionCard}>
        <SettingItem
          icon="key-outline"
          label={content('privacyAndSecurity.changePassword')}
          description={content('privacyAndSecurity.changePasswordDescription')}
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
              thumbColor={isDarkMode ? colors.text.primary : colors.neutral[50]}
            />
          }
        />
        <SettingItem
          icon="phone-portrait-outline"
          label={content('privacyAndSecurity.twoFactorAuthentication')}
          description={content('privacyAndSecurity.twoFactorAuthentication')}
          showArrow={false}
          rightElement={
            <Switch
              value={twoFactorEnabled}
              onValueChange={(v) =>
                handleToggle(
                  content('privacyAndSecurity.twoFactorAuthenticationToggle'),
                  v,
                  setTwoFactorEnabled,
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
          icon="laptop-outline"
          label={content('privacyAndSecurity.activeSessions')}
          description={content('privacyAndSecurity.activeSessionsDescription')}
          value={content(
            'privacyAndSecurity.activeSessionsValue',
            activeSessions.length,
          )}
          onPress={handleActiveSessions}
        />
      </Card>
    </View>
  );
}

export default SecuritySettings;
