import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Card from '@components/Card';
import SettingItem from '#app/PrivacySecurity/SettingItem';
import styles from './styles';
import type { SecuritySettingsProps } from '#app/PrivacySecurity/types';

function SecuritySettings({
  sessions,
  openAccountSecurity,
}: SecuritySettingsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <>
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
            onPress={openAccountSecurity}
          />
        </Card>
      </View>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
          {content('privacyAndSecurity.activeSessions')}
        </Text>
        <Card style={styles.sectionCard}>
          {sessions.map((session) => (
            <SettingItem
              key={session.id}
              icon="laptop-outline"
              label={session.device}
              description={content('privacyAndSecurity.sessionDescription', {
                time: session.time,
                isCurrentSession: session.isCurrentSession,
              })}
              showArrow={false}
            />
          ))}
        </Card>
      </View>
    </>
  );
}

export default SecuritySettings;
