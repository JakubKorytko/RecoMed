import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';

function CurrentMedicationsField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.currentMedicationsLabel}
      placeholder={labels.currentMedicationsPlaceholder}
      value={state.currentMedications}
      onChangeText={actions.setCurrentMedications}
      multiline
      numberOfLines={3}
    />
  );
}

export default CurrentMedicationsField;
