import React from 'react';
import FormField from '@components/FormField';
import { useCaseNew } from '#app/CaseNew/Context';

function DescriptionField() {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormField
      label={labels.descriptionLabel}
      required
      placeholder={labels.descriptionPlaceholder}
      value={state.description}
      onChangeText={actions.setDescription}
      multiline
      numberOfLines={6}
    />
  );
}

export default DescriptionField;
