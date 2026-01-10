import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type CaseDiagnosisProps = {
  diagnosis: string;
};

function CaseDiagnosis({ diagnosis }: CaseDiagnosisProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: colors.success + '10',
          borderColor: colors.success + '30',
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
