import React from 'react';
import FormField from '@components/FormField';
import FieldAnchor from '#app/CaseNew/FieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import INPUT_LIMITS from '@src/constants/inputLimits';

function DescriptionField() {
  const { labels, state, errors, actions } = useCaseNew();

  return (
    <FieldAnchor field="description">
      <FormField
        label={labels.descriptionLabel}
        required
        error={errors.description}
        placeholder={labels.descriptionPlaceholder}
        value={state.description}
        maxLength={INPUT_LIMITS.caseDescription}
        showCharCount
        onChangeText={actions.setDescription}
        multiline
        numberOfLines={6}
      />
    </FieldAnchor>
  );
}

export default DescriptionField;
