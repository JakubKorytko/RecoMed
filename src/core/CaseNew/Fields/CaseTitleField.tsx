import React from 'react';
import FormField from '@components/FormField';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';

// The counter only appears near the limit to keep the empty form calm.
const TITLE_COUNT_FROM = 120;

function CaseTitleField() {
  const { labels, state, errors, actions } = useCaseNew();

  return (
    <FieldAnchor field="title">
      <FormField
        label={labels.caseTitleLabel}
        required
        error={errors.title}
        placeholder={labels.caseTitlePlaceholder}
        value={state.title}
        onChangeText={actions.setTitle}
        maxLength={150}
        showCharCount={state.title.length >= TITLE_COUNT_FROM}
      />
    </FieldAnchor>
  );
}

export default CaseTitleField;
