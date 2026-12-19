import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import FormField from '@components/FormField';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';
import type { KeyAsString } from 'type-fest';

function PatientInfoSection() {
  const { colors } = useTheme();
  const { labels, state, errors, genderLabels, actions } = useCaseNew();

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
        <View style={[styles.segments, { borderColor: colors.border.default }]}>
          {(
            Object.keys(genderLabels) as KeyAsString<typeof genderLabels>[]
          ).map((gender) => {
            const selected = state.patientGender === gender;
            return (
              <TouchableOpacity
                key={gender}
                style={[
                  styles.segment,
                  selected && {
                    backgroundColor: withAlpha(colors.primary[500], 'soft'),
                  },
                ]}
                onPress={() => actions.setPatientGender(gender)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    {
                      color: selected
                        ? colors.primary[500]
                        : colors.text.secondary,
                    },
                  ]}
                >
                  {genderLabels[gender]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

export default PatientInfoSection;
