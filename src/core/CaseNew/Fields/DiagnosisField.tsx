import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';

function DiagnosisField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.diagnosisLabel}
      placeholder={labels.diagnosisPlaceholder}
      value={state.diagnosis}
      onChangeText={actions.setDiagnosis}
    />
  );
}

export default DiagnosisField;
