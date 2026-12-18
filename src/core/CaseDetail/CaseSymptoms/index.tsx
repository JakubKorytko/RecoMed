import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CaseSymptomsProps } from './types';

function CaseSymptoms({ symptoms }: CaseSymptomsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card style={styles.card} variant="flat">
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('cases.presentingSymptoms')}
      </Text>
      <View style={styles.list}>
        {symptoms.map((symptom, index) => (
          <View
            key={index}
            style={[
              styles.chip,
              { backgroundColor: withAlpha(colors.primary[500], 'medium') },
            ]}
          >
            <Text style={[styles.text, { color: colors.primary[500] }]}>
              {symptom}
            </Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

export default CaseSymptoms;
