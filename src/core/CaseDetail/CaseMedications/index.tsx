import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { CaseMedicationsProps } from './types';

function CaseMedications({ medications }: CaseMedicationsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (medications.length === 0) {
    return null;
  }

  return (
    <Card style={styles.card} variant="flat">
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('cases.currentMedications')}
      </Text>
      {medications.map((med, index) => (
        <View
          key={index}
          style={[styles.item, { borderBottomColor: colors.border.default }]}
        >
          <Ionicons
            name="medical-outline"
            size={16}
            color={colors.primary[500]}
          />
          <Text style={[styles.text, { color: colors.text.primary }]}>
            {med}
          </Text>
        </View>
      ))}
    </Card>
  );
}

export default CaseMedications;
