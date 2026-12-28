import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';
import INPUT_LIMITS from '@src/constants/inputLimits';

function DiagnosisField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.diagnosisLabel}
      placeholder={labels.diagnosisPlaceholder}
      value={state.diagnosis}
      maxLength={INPUT_LIMITS.clinicalText}
      showCharCount
      onChangeText={actions.setDiagnosis}
    />
  );
}

export default DiagnosisField;
