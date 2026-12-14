import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { RecoveryCodeGateProps } from './types';

/** Shows a new recovery code in place of its children, then leads to the login screen. */
function RecoveryCodeGate({ code, username, children }: RecoveryCodeGateProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  if (!code) return children;

  return (
    <View style={styles.group}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {content('demo.codeTitle')}
      </Text>
      <Text selectable style={[styles.code, { color: colors.primary[500] }]}>
        {code}
      </Text>
      <Text style={[styles.text, { color: colors.text.secondary }]}>
        {content('demo.codeBody')}
      </Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        onPress={() => {
          router.replace({
            pathname: '/auth/login',
            params: { username },
          });
        }}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{content('demo.codeSaved')}</Text>
      </TouchableOpacity>
    </View>
  );
}

export default RecoveryCodeGate;
