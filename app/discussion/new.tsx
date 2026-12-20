import React from 'react';
import FormLayout from '@components/FormLayout';
import PrimaryColumn from '#app/DiscussionNew/PrimaryColumn';
import SecondaryColumn from '#app/DiscussionNew/SecondaryColumn';
import useNewDiscussionForm from '#app/DiscussionNew/useNewDiscussionForm';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';

const CASCADE_KEY = 'discussion-new';

function NewDiscussionScreen() {
  const { content } = useContent();
  const form = useNewDiscussionForm();
  const { isWide } = useResponsiveLayout();
  const contentLines = isWide ? 12 : 8;

  return (
    <FormLayout
      title={
        form.isEditMode
          ? content('discussions.new.editScreenTitle')
          : content('discussions.new.title')
      }
      onBack={form.goBack}
      maxWidth={1360}
      primary={
        <PrimaryColumn
          form={form}
          cascadeKey={CASCADE_KEY}
          contentLines={contentLines}
        />
      }
      secondary={<SecondaryColumn form={form} cascadeKey={CASCADE_KEY} />}
      submitLabel={
        form.submitting
          ? content('common.submitting')
          : content('common.submit')
      }
      submitting={form.submitting}
      onSubmit={() => {
        void form.handleSubmit();
      }}
    />
  );
}

export default NewDiscussionScreen;
