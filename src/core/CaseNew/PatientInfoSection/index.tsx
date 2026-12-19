import React from 'react';
import { Text, View } from 'react-native';
import FormField from '@components/FormField';
import { useTheme } from '@src/context/ThemeContext';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import GenderSegments from './GenderSegments';
import styles from './styles';

function PatientInfoSection() {
  const { colors } = useTheme();
  const { labels, state, errors, actions } = useCaseNew();

  return (
    <View style={styles.row}>
      <View style={styles.age}>
        <FieldAnchor field="patientAge">
          <FormField
            label={labels.ageLabel}
            required
            error={errors.patientAge}
            value={state.patientAge}
            onChangeText={(value) =>
              actions.setPatientAge(value.replace(/\D/g, ''))
            }
            keyboardType="numeric"
            maxLength={3}
          />
        </FieldAnchor>
      </View>
      <View style={styles.gender}>
        <Text style={[styles.label, { color: colors.text.primary }]}>
          {labels.genderLabel}
        </Text>
        <GenderSegments />
      </View>
    </View>
  );
}

export default PatientInfoSection;
