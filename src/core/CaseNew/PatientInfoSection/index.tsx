import React from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';
import type { KeyAsString } from 'type-fest';

function PatientInfoSection() {
  const { colors } = useTheme();
  const { labels, state, genderLabels, actions } = useCaseNew();

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.patientInfoTitle} />
      <View style={styles.patientRow}>
        <View style={styles.ageInput}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
                color: colors.text.primary,
              },
            ]}
            placeholder={labels.agePlaceholder}
            placeholderTextColor={colors.neutral[500]}
            value={state.patientAge}
            onChangeText={(value) =>
              actions.setPatientAge(value.replace(/\D/g, ''))
            }
            keyboardType="numeric"
            maxLength={3}
            textAlignVertical="center"
            {...(Platform.OS === 'android'
              ? { includeFontPadding: false }
              : {})}
          />
        </View>
        <View style={styles.genderButtons}>
          {(
            Object.keys(genderLabels) as KeyAsString<typeof genderLabels>[]
          ).map((gender) => (
            <TouchableOpacity
              key={gender}
              style={[
                styles.genderButton,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                state.patientGender === gender && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => actions.setPatientGender(gender)}
            >
              <Text
                style={[
                  styles.genderButtonText,
                  { color: colors.text.secondary },
                  state.patientGender === gender && { color: '#FFFFFF' },
                ]}
              >
                {genderLabels[gender]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

export default PatientInfoSection;
