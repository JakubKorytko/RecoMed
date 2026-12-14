import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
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
      <TouchableOpacity
        style={[styles.outlineButton, { borderColor: colors.primary[500] }]}
        onPress={() => {
          window.open(`/auth/login?as=${otherRole}`, '_blank', 'noopener');
        }}
        accessibilityRole="button"
      >
        <Text style={[styles.outlineText, { color: colors.primary[500] }]}>
          {content(labels[otherRole])}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default DemoPanel;
