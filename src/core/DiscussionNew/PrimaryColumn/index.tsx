import React from 'react';
import FormFieldAnchor from '@components/FormFieldAnchor';
import FormField from '@components/FormField';
import FormSectionCard from '@components/FormSectionCard';
import CategorySelector from '#app/DiscussionNew/CategorySelector';
import { useContent } from '@src/context/ContentContext';
import INPUT_LIMITS from '@src/constants/inputLimits';
import type { PrimaryColumnProps } from './types';

function PrimaryColumn({ form, cascadeKey, contentLines }: PrimaryColumnProps) {
  const { content } = useContent();

  return (
    <>
      <FormSectionCard cascadeKey={cascadeKey} index={0}>
        <FormFieldAnchor field="category" focusRequest={form.submitFocus}>
          <CategorySelector
            label={content('common.category')}
            categories={form.categories}
            selected={form.category}
            error={form.errors.category}
            onSelect={form.setCategory}
          />
        </FormFieldAnchor>
        <FormFieldAnchor field="title" focusRequest={form.submitFocus}>
          <FormField
            label={content('discussions.new.titleLabel')}
            required
            hint={content('discussions.new.titleHint')}
            placeholder={content('discussions.new.titlePlaceholder')}
            value={form.title}
            onChangeText={form.setTitle}
            error={form.errors.title ?? undefined}
            maxLength={200}
            showCharCount
          />
        </FormFieldAnchor>
        <FormFieldAnchor field="content" focusRequest={form.submitFocus}>
          <FormField
            label={content('discussions.new.discussionContent')}
            required
            hint={content('discussions.new.contentHint')}
            placeholder={content('discussions.new.contentPlaceholder')}
            value={form.contentText}
            maxLength={INPUT_LIMITS.discussion}
            showCharCount
            onChangeText={form.setContentText}
            error={form.errors.content ?? undefined}
            multiline
            numberOfLines={contentLines}
          />
        </FormFieldAnchor>
      </FormSectionCard>
    </>
  );
}

export default PrimaryColumn;
