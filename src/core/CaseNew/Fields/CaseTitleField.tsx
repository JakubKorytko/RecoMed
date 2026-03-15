import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';

function CaseTitleField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.caseTitleLabel}
      required
      placeholder={labels.caseTitlePlaceholder}
      value={state.title}
      onChangeText={actions.setTitle}
      maxLength={150}
      showCharCount
    />
  );
}

export default CaseTitleField;
