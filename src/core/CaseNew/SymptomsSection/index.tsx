import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ChipSelector from '@components/ChipSelector';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function SymptomsSection() {
  const { colors } = useTheme();
  const {
    labels,
    state,
    errors,
    customSymptoms,
    actions,
    symptomSuggestionList,
  } = useCaseNew();

  return (
    <FieldAnchor field="symptoms">
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {labels.symptomsTitle}
        <Text style={styles.required}> *</Text>
      </Text>
      <ChipSelector
        options={symptomSuggestionList}
        selected={state.symptoms}
        onToggle={actions.toggleSymptom}
      />
      <View style={styles.addSymptomRow}>
        <TextInput
          style={[
            styles.input,
            styles.addSymptomInput,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
              color: colors.text.primary,
            },
          ]}
          placeholder={labels.addCustomSymptomPlaceholder}
          placeholderTextColor={colors.neutral[500]}
          value={state.customSymptom}
          onChangeText={actions.setCustomSymptom}
          onSubmitEditing={actions.addCustomSymptom}
          textAlignVertical="center"
          {...(Platform.OS === 'android' ? { includeFontPadding: false } : {})}
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            {
              backgroundColor: withAlpha(colors.primary[500], 'soft'),
              borderColor: withAlpha(colors.primary[500], 'intense'),
            },
          ]}
          onPress={actions.addCustomSymptom}
        >
          <Ionicons name="add" size={22} color={colors.primary[500]} />
        </TouchableOpacity>
      </View>
      {customSymptoms.length > 0 && (
        <View style={styles.customSymptoms}>
          {customSymptoms.map((symptom) => (
            <TouchableOpacity
              key={symptom}
              style={[
                styles.chip,
                {
                  backgroundColor: withAlpha(colors.primary[500], 'soft'),
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => actions.toggleSymptom(symptom)}
            >
              <Text
                style={[styles.chipText, { color: colors.primary[500] }]}
                numberOfLines={1}
              >
                {symptom}
              </Text>
              <Ionicons name="close" size={14} color={colors.primary[500]} />
            </TouchableOpacity>
          ))}
        </View>
      )}
      {errors.symptoms ? (
        <Text style={[styles.error, { color: colors.error }]}>
          {errors.symptoms}
        </Text>
      ) : null}
    </FieldAnchor>
  );
}

export default SymptomsSection;
