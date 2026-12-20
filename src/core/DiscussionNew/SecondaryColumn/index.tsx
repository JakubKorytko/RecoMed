import React from 'react';
import FormSectionCard from '@components/FormSectionCard';
import GuidanceCard from '#app/DiscussionNew/GuidanceCard';
import TagsSection from '#app/DiscussionNew/TagsSection';
import { useContent } from '@src/context/ContentContext';
import type { SecondaryColumnProps } from './types';

function SecondaryColumn({ form, cascadeKey }: SecondaryColumnProps) {
  const { content } = useContent();

  return (
    <>
      <FormSectionCard
        cascadeKey={cascadeKey}
        index={1}
        title={content('common.tags')}
        counter={`${form.tagPicker.selected.length}/${form.tagPicker.max}`}
        counterAccent={form.tagPicker.selected.length >= form.tagPicker.max}
        optional
      >
        <TagsSection picker={form.tagPicker} />
      </FormSectionCard>
      <FormSectionCard
        cascadeKey={cascadeKey}
        index={2}
        title={content('discussions.new.tipsTitle')}
      >
        <GuidanceCard />
      </FormSectionCard>
    </>
  );
}

export default SecondaryColumn;
