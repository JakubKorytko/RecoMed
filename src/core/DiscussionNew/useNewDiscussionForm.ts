import { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI, APISessionCache, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import useOnChange from '@src/hooks/useOnChange';
import useDiscussionCategories from './useDiscussionCategories';
import { getFirstInvalidField, getInvalidFields } from './validation';
import type { APITypes } from '@api';
import type { URLParamsWithOptionalID } from '@src/types/misc';
import type { DiscussionFieldKey } from './validation';

const MAX_TAGS = 5;

type SubmitFocus = { field: DiscussionFieldKey; id: number };

function useNewDiscussionForm() {
  const router = useAppRouter();
  const params = useLocalSearchParams<URLParamsWithOptionalID>();
  const editId = params.id ?? null;
  const { content, contentGroup } = useContent();
  const { showModal } = useModal();

  const tagSuggestionList = Object.values(
    contentGroup('discussions.new.tagSuggestions'),
  );

  const [title, setTitle] = useState('');
  const [contentText, setContentText] = useState('');
  const [category, setCategory] =
    useState<APITypes.Discussions.DiscussionCategory | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitFocus, setSubmitFocus] = useState<SubmitFocus | null>(null);

  const categories = useDiscussionCategories();

  // `weak: true` keeps the hook from requesting `/discussions//` when there is no id.
  const { value: existingDiscussion, status: existingDiscussionStatus } =
    useAPI('discussions$getDiscussionById', {
      weak: true,
      discussionId: editId ?? undefined,
    });

  useOnChange([editId, existingDiscussionStatus, existingDiscussion], () => {
    if (!editId) return;
    if (existingDiscussionStatus !== APIStatus.success || !existingDiscussion) {
      return;
    }
    setTitle(existingDiscussion.title);
    setContentText(existingDiscussion.content);
    setCategory(existingDiscussion.category);
    setTags(existingDiscussion.tags);
  });

  const invalid = getInvalidFields({ title, contentText, category });
  // Errors appear only after the first failed submit.
  const showErrors = submitFocus !== null;
  const errors = {
    category:
      showErrors && invalid.category
        ? content('discussions.new.selectCategoryRequired')
        : null,
    title:
      showErrors && invalid.title
        ? content('discussions.new.enterTitle')
        : null,
    content:
      showErrors && invalid.content
        ? content('discussions.new.enterContent')
        : null,
  };

  const toggleTag = (tag: string) => {
    setTags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      return prev.length < MAX_TAGS ? [...prev, tag] : prev;
    });
  };

  const addCustomTag = () => {
    const tag = customTag.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !tags.includes(tag) && tags.length < MAX_TAGS) {
      setTags((prev) => [...prev, tag]);
      setCustomTag('');
    }
  };

  const showFailedModal = () => {
    showModal({
      title: content('discussions.new.discussionFailedTitle'),
      message: content('discussions.new.discussionFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: '#EF4444',
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleSubmit = async () => {
    if (submitting) return;
    const firstErrorField = getFirstInvalidField(invalid);
    if (firstErrorField) {
      setSubmitFocus((prev) => ({
        field: firstErrorField,
        id: (prev?.id ?? 0) + 1,
      }));
      return;
    }

    setSubmitting(true);
    const body = {
      title: title.trim(),
      content: contentText.trim(),
      category: category ?? undefined,
    };
    const result = editId
      ? await callAPI('discussions$updateDiscussion', {
          params: { discussionId: editId },
          body,
        })
      : await callAPI('discussions$createDiscussion', {
          params: undefined,
          body: { ...body, tags },
        });
    setSubmitting(false);

    if (result.status !== APIStatus.success || !result.value) {
      showFailedModal();
      return;
    }

    const destId = String(editId ?? result.value.id);
    APISessionCache.invalidateDiscussionData(destId);
    router.replace(`/discussion/${destId}`);
  };

  return {
    isEditMode: Boolean(editId),
    categories,
    tagSuggestionList,
    title,
    setTitle,
    contentText,
    setContentText,
    category,
    setCategory,
    tags,
    customTag,
    setCustomTag,
    submitting,
    submitFocus,
    errors,
    toggleTag,
    addCustomTag,
    handleSubmit,
    goBack: () => router.back(),
  };
}

export default useNewDiscussionForm;
export { MAX_TAGS };
