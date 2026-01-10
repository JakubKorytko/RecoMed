import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type CaseSymptomsProps = {
  symptoms: string[];
};

function CaseSymptoms({ symptoms }: CaseSymptomsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card style={styles.card}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('cases.presentingSymptoms')}
      </Text>
      <View style={styles.list}>
        {symptoms.map((symptom, index) => (
          <View
            key={index}
            style={[
              styles.chip,
              { backgroundColor: colors.primary[500] + '20' },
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
