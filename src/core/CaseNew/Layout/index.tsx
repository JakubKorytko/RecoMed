import React from 'react';
import FormLayout from '@components/FormLayout';
import { useCaseNew } from '#app/CaseNew/Context';
import type { CaseNewLayoutProps } from '#app/CaseNew/Layout/types';

function CaseNewLayout({ primary, secondary }: CaseNewLayoutProps) {
  const { labels, state, actions } = useCaseNew();

  return (
    <FormLayout
      title={labels.screenTitle}
      onBack={actions.handleBack}
      primary={primary}
      secondary={secondary}
      submitLabel={
        state.submitting ? labels.submittingLabel : labels.submitLabel
      }
      submitting={state.submitting}
      onSubmit={() => {
        void actions.handleSubmit();
      }}
    />
  );
}

export default CaseNewLayout;
