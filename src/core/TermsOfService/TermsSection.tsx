import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

interface TermsSectionProps {
  number: string;
  title: string;
  content: string;
}

function TermsSection({ number, title, content }: TermsSectionProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.termsSection}>
      <View style={styles.termsTitleRow}>
        <View
          style={[styles.termsNumber, { backgroundColor: colors.primary[500] }]}
        >
          <Text style={styles.termsNumberText}>{number}</Text>
        </View>
        <Text style={[styles.termsTitle, { color: colors.text.primary }]}>
          {title}
        </Text>
      </View>
      <Text style={[styles.termsContent, { color: colors.text.secondary }]}>
        {content}
      </Text>
    </View>
  );
}

export default TermsSection;
