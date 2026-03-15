import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';

function TreatmentField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.treatmentLabel}
      placeholder={labels.treatmentPlaceholder}
      value={state.proposedTreatment}
      onChangeText={actions.setProposedTreatment}
      multiline
      numberOfLines={3}
    />
  );
}

export default TreatmentField;
