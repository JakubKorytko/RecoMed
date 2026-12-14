import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

function RecoveryCode({
  code,
  onContinue,
}: {
  code: string;
  onContinue: () => void;
}) {
  const { colors } = useTheme();
  const { content } = useContent();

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
        onPress={onContinue}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{content('demo.codeSaved')}</Text>
      </TouchableOpacity>
    </View>
  );
}

export default RecoveryCode;
