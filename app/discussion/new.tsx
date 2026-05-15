import React, { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI, useAPI } from '@api';
import CategorySelector from '#app/DiscussionNew/CategorySelector';
import ContentField from '#app/DiscussionNew/ContentField';
import GuidelinesCard from '#app/DiscussionNew/GuidelinesCard';
import NewDiscussionLayout from '#app/DiscussionNew/NewDiscussionLayout';
import SubmitFooter from '#app/DiscussionNew/SubmitFooter';
import TagsSection from '#app/DiscussionNew/TagsSection';
import TipsCard from '#app/DiscussionNew/TipsCard';
import TitleField from '#app/DiscussionNew/TitleField';
import useDiscussionCategories from '#app/DiscussionNew/useDiscussionCategories';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import type { APITypes } from '@api';
import type { URLParamsWithOptionalID } from '@src/types/misc';

const MAX_TAGS = 5;

function NewDiscussionScreen() {
  const router = useAppRouter();
  const params = useLocalSearchParams<URLParamsWithOptionalID>();
  const editId = params.id ?? null;
  const insets = useSafeAreaInsets();
  const { content, contentGroup } = useContent();
  const { showModal } = useModal();

  const tagSuggestions = contentGroup('discussions.new.tagSuggestions');
  const tagSuggestionList = Object.values(tagSuggestions);

  const [title, setTitle] = useState('');
  const [contentText, setContentText] = useState('');
  const [category, setCategory] =
    useState<APITypes.Discussions.DiscussionCategory | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const categories = useDiscussionCategories();

  // fetch existing discussion when editing
  // use weak:true and pass undefined when no editId so the hook won't fire
  // a request with an empty string (which resulted in requests to `/discussions//`).
  const { value: existingDiscussion, status: existingDiscussionStatus } =
    useAPI('discussions$getDiscussionById', {
      weak: true,
      discussionId: editId ?? undefined,
    });

  useEffect(() => {
    if (!editId) return;
    if (existingDiscussionStatus !== APIStatus.success || !existingDiscussion) {
      return;
    }
    setTitle(existingDiscussion.title);
    setContentText(existingDiscussion.content);
    setCategory(existingDiscussion.category);
    setTags(existingDiscussion.tags);
  }, [editId, existingDiscussionStatus, existingDiscussion]);

  const toggleTag = (tag: string) => {
    setTags((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((t) => t !== tag);
      }
      if (prev.length < MAX_TAGS) {
        return [...prev, tag];
      }
      return prev;
    });
  };

  const addCustomTag = () => {
    const tag = customTag.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !tags.includes(tag) && tags.length < MAX_TAGS) {
      setTags((prev) => [...prev, tag]);
      setCustomTag('');
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    if (!title.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: content('discussions.new.enterTitle'),
        icon: 'alert-circle-outline',
        iconColor: '#EF4444',
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!contentText.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: content('discussions.new.enterContent'),
        icon: 'alert-circle-outline',
        iconColor: '#EF4444',
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!category) {
      showModal({
        title: content('common.missingInformation'),
        message: content('discussions.new.selectCategoryRequired'),
        icon: 'alert-circle-outline',
        iconColor: '#EF4444',
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    setSubmitting(true);

    let result;
    if (editId) {
      result = await callAPI('discussions$updateDiscussion', {
        params: { discussionId: editId },
        body: {
          title: title.trim(),
          content: contentText.trim(),
          category,
        },
      });
    } else {
      result = await callAPI('discussions$createDiscussion', {
        params: undefined,
        body: {
          title: title.trim(),
          content: contentText.trim(),
          category,
          tags,
        },
      });
    }

    setSubmitting(false);

    if (result.status !== APIStatus.success || !result.value) {
      showModal({
        title: content('discussions.new.discussionFailedTitle'),
        message: content('discussions.new.discussionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: '#EF4444',
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    const destId = editId ?? result.value.id;
    router.replace(`/discussion/${destId}`);
  };

  return (
    <NewDiscussionLayout
      title={
        editId
          ? content('discussions.new.editScreenTitle')
          : content('discussions.new.title')
      }
      onBack={() => router.back()}
      bottomInset={insets.bottom}
      footer={
        <SubmitFooter
          bottomInset={insets.bottom}
          submitting={submitting}
          onSubmit={() => {
            void handleSubmit();
          }}
        />
      }
    >
      <CategorySelector
        label={`${content('common.category')} *`}
        hint={content('discussions.new.selectCategory')}
        categories={categories}
        selected={category}
        onSelect={setCategory}
      />
      <TitleField
        label={`${content('discussions.new.titleLabel')} *`}
        hint={content('discussions.new.titleHint')}
        placeholder={content('discussions.new.titlePlaceholder')}
        value={title}
        maxLength={200}
        onChange={setTitle}
      />
      <ContentField
        label={`${content('discussions.new.discussionContent')} *`}
        hint={content('discussions.new.contentHint')}
        placeholder={content('discussions.new.contentPlaceholder')}
        value={contentText}
        onChange={setContentText}
      />
      <TipsCard />
      <TagsSection
        tags={tags}
        suggestions={tagSuggestionList}
        customTag={customTag}
        maxTags={MAX_TAGS}
        onToggleTag={toggleTag}
        onCustomTagChange={setCustomTag}
        onAddCustomTag={addCustomTag}
      />
      <GuidelinesCard />
    </NewDiscussionLayout>
  );
}

export default NewDiscussionScreen;
