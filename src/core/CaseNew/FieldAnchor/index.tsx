import FormFieldAnchor from '@components/FormFieldAnchor';
import { useCaseNew } from '#app/CaseNew/Context';
import type React from 'react';
import type { FieldKey } from '#app/CaseNew/Context/useNewCaseForm/validation';

type FieldAnchorProps = {
  field: FieldKey;
  effect?: 'shake' | 'flash';
  children: React.ReactNode;
};

function FieldAnchor({ field, effect, children }: FieldAnchorProps) {
  const { state } = useCaseNew();

  return (
    <FormFieldAnchor
      field={field}
      focusRequest={state.submitFocus}
      effect={effect}
    >
      {children}
    </FormFieldAnchor>
  );
}

export default FieldAnchor;
