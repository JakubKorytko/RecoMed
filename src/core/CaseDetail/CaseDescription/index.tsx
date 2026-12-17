import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { CaseDescriptionProps } from './types';

function CaseDescription({ description }: CaseDescriptionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card style={styles.card} variant="flat">
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('cases.caseDescription')}
      </Text>
      <Text style={[styles.text, { color: colors.text.secondary }]}>
        {description}
      </Text>
    </Card>
  );
}

export default CaseDescription;
