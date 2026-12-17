import React from 'react';
import { Platform, Text, View } from 'react-native';
import Card from '@components/Card';
import MenuItem from '#app/Profile/MenuItem';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import styles from './styles';

const labels = {
  doctor: 'demo.openAsDoctor',
  admin: 'demo.openAsAdmin',
} as const;

/** A second window keeps its own login, so both users can chat in one sandbox. */
function DemoPanel() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const otherRole = currentUser?.role === 'admin' ? 'doctor' : 'admin';

  if (Platform.OS !== 'web') return null;

  return (
    <View style={styles.panel}>
      <Text style={[styles.panelTitle, { color: colors.text.tertiary }]}>
        {content('demo.section')}
      </Text>
      <Card style={styles.panelCard}>
        <MenuItem
          icon="people-outline"
          label={content(labels[otherRole])}
          onPress={() => {
            window.open(`/auth/login?as=${otherRole}`, '_blank', 'noopener');
          }}
        />
      </Card>
    </View>
  );
}

export default DemoPanel;
