import React from 'react';
import FormFieldAnchor from '@components/FormFieldAnchor';
import FormField from '@components/FormField';
import FormLayout from '@components/FormLayout';
import FormSectionCard from '@components/FormSectionCard';
import CategorySelector from '#app/DiscussionNew/CategorySelector';
import GuidanceCard from '#app/DiscussionNew/GuidanceCard';
import TagsSection from '#app/DiscussionNew/TagsSection';
import useNewDiscussionForm, {
  MAX_TAGS,
} from '#app/DiscussionNew/useNewDiscussionForm';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';

const CASCADE_KEY = 'discussion-new';

function NewDiscussionScreen() {
  const { content } = useContent();
  const form = useNewDiscussionForm();
  const { submitFocus } = form;
  const { isWide } = useResponsiveLayout();
  const contentLines = isWide ? 12 : 8;

  const primary = (
    <>
      <FormSectionCard cascadeKey={CASCADE_KEY} index={0}>
        <FormFieldAnchor field="category" focusRequest={submitFocus}>
          <CategorySelector
            label={content('common.category')}
            categories={form.categories}
            selected={form.category}
            error={form.errors.category}
            onSelect={form.setCategory}
          />
        </FormFieldAnchor>
        <FormFieldAnchor field="title" focusRequest={submitFocus}>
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
        <FormFieldAnchor field="content" focusRequest={submitFocus}>
          <FormField
            label={content('discussions.new.discussionContent')}
            required
            hint={content('discussions.new.contentHint')}
            placeholder={content('discussions.new.contentPlaceholder')}
            value={form.contentText}
            onChangeText={form.setContentText}
            error={form.errors.content ?? undefined}
            multiline
            numberOfLines={contentLines}
          />
        </FormFieldAnchor>
      </FormSectionCard>
    </>
  );

  const secondary = (
    <>
      <FormSectionCard
        cascadeKey={CASCADE_KEY}
        index={1}
        title={content('common.tags')}
        counter={`${form.tags.length}/${MAX_TAGS}`}
        counterAccent={form.tags.length >= MAX_TAGS}
        optional
      >
        <TagsSection
          tags={form.tags}
          suggestions={form.tagSuggestionList}
          customTag={form.customTag}
          maxTags={MAX_TAGS}
          onToggleTag={form.toggleTag}
          onCustomTagChange={form.setCustomTag}
          onAddCustomTag={form.addCustomTag}
        />
      </FormSectionCard>
      <FormSectionCard
        cascadeKey={CASCADE_KEY}
        index={2}
        title={content('discussions.new.tipsTitle')}
      >
        <GuidanceCard />
      </FormSectionCard>
    </>
  );

  return (
    <FormLayout
      title={
        form.isEditMode
          ? content('discussions.new.editScreenTitle')
          : content('discussions.new.title')
      }
      onBack={form.goBack}
      maxWidth={1360}
      primary={primary}
      secondary={secondary}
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
