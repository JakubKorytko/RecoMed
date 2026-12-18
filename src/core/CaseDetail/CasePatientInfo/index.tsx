import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useCountUp from '@src/hooks/useCountUp';
import styles from './styles';
import type { CasePatientInfoProps } from './types';

function CasePatientInfo({ age, gender }: CasePatientInfoProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const animatedAge = useCountUp(age, 'case-patient-age');

  return (
    <Card style={styles.card} variant="flat">
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('cases.patientInformation')}
      </Text>
      <View style={styles.grid}>
        <View
          style={[styles.item, { backgroundColor: colors.background.tertiary }]}
        >
          <Ionicons
            name="person-outline"
            size={18}
            color={colors.neutral[400]}
          />
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {content('cases.age')}
          </Text>
          <Text style={[styles.value, { color: colors.text.primary }]}>
            {animatedAge} {content('cases.years')}
          </Text>
        </View>
        <View
          style={[styles.item, { backgroundColor: colors.background.tertiary }]}
        >
          <Ionicons
            name="male-female-outline"
            size={18}
            color={colors.neutral[400]}
          />
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {content('cases.gender')}
          </Text>
          <Text style={[styles.value, { color: colors.text.primary }]}>
            {gender.charAt(0).toUpperCase() + gender.slice(1)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

export default CasePatientInfo;
