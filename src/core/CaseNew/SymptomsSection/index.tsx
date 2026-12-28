import React from 'react';
import { Text } from 'react-native';
import ChipEntry from '@components/ChipEntry';
import ChipSelector from '@components/ChipSelector';
import FieldError from '@components/FieldError';
import INPUT_LIMITS from '@src/constants/inputLimits';
import { useTheme } from '@src/context/ThemeContext';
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
      <ChipEntry
        placeholder={labels.addCustomSymptomPlaceholder}
        value={state.customSymptom}
        onChangeText={actions.setCustomSymptom}
        onAdd={actions.addCustomSymptom}
        maxLength={INPUT_LIMITS.caseListItem}
        items={customSymptoms}
        onRemove={actions.toggleSymptom}
      />
      {errors.symptoms ? <FieldError message={errors.symptoms} /> : null}
    </FieldAnchor>
  );
}

export default SymptomsSection;
