import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type CaseProposedTreatmentProps = {
  treatment: string;
};

function CaseProposedTreatment({ treatment }: CaseProposedTreatmentProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card style={styles.card}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('cases.proposedTreatment')}
      </Text>
      <Text style={[styles.text, { color: colors.text.secondary }]}>
        {treatment}
      </Text>
    </Card>
  );
}

export default CaseProposedTreatment;
