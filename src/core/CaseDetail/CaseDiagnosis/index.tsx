import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CaseDiagnosisProps } from './types';

function CaseDiagnosis({ diagnosis }: CaseDiagnosisProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: withAlpha(colors.success, 'subtle'),
          borderColor: withAlpha(colors.success, 'strong'),
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons name="checkmark-circle" size={20} color={colors.success} />
        <Text style={[styles.title, { color: colors.success }]}>
          {content('common.diagnosis')}
        </Text>
      </View>
      <Text style={[styles.text, { color: colors.text.primary }]}>
        {diagnosis}
      </Text>
    </Card>
  );
}

export default CaseDiagnosis;
