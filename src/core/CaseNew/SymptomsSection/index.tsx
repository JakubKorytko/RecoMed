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
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function SymptomsSection() {
  const { colors } = useTheme();
  const { labels, state, customSymptoms, actions, symptomSuggestionList } =
    useCaseNew();

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.symptomsTitle} />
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
          style={[styles.addButton, { backgroundColor: colors.primary[500] }]}
          onPress={actions.addCustomSymptom}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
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
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => actions.toggleSymptom(symptom)}
            >
              <Text
                style={[styles.chipText, { color: '#FFFFFF' }]}
                numberOfLines={1}
              >
                {symptom}
              </Text>
              <Ionicons name="close" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default SymptomsSection;
