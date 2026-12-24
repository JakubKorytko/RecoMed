import { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI, APISessionCache, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import useOnChange from '@src/hooks/useOnChange';
import openSavedDetail from '@src/utils/openSavedDetail';
import useDiscussionCategories from './useDiscussionCategories';
import useDiscussionTags from './useDiscussionTags';
import {
  getFirstInvalidField,
  getInvalidFields,
  getVisibleErrors,
} from './validation';
import type { APITypes } from '@api';
import type { URLParamsWithOptionalID } from '@src/types/misc';
import type { NewDiscussionForm } from './types';
import type { DiscussionFieldKey } from './validation';

type SubmitFocus = { field: DiscussionFieldKey; id: number };

function useNewDiscussionForm(): NewDiscussionForm {
  const router = useAppRouter();
  const params = useLocalSearchParams<URLParamsWithOptionalID>();
  const editId = params.id ?? null;
  const { content } = useContent();
  const { showModal } = useModal();

  const [title, setTitle] = useState('');
  const [contentText, setContentText] = useState('');
  const [category, setCategory] =
    useState<APITypes.Discussions.DiscussionCategory | null>(null);
  const tagPicker = useDiscussionTags();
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
    tagPicker.setSelected(existingDiscussion.tags);
  });

  const invalid = getInvalidFields({ title, contentText, category });
  const errors = getVisibleErrors({
    invalid,
    visible: submitFocus !== null,
    translate: (path) => content(path),
  });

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
          body: { ...body, tags: tagPicker.selected },
        });
    setSubmitting(false);

    if (result.status !== APIStatus.success || !result.value) {
      showFailedModal();
      return;
    }

    const destId = String(editId ?? result.value.id);
    APISessionCache.invalidateDiscussionData(destId);
    openSavedDetail(`/discussion/${destId}`, Boolean(editId));
  };

  return {
    isEditMode: Boolean(editId),
    categories,
    title,
    setTitle,
    contentText,
    setContentText,
    category,
    setCategory,
    tagPicker,
    submitting,
    submitFocus,
    errors,
    handleSubmit,
    goBack: () => router.back(),
  };
}

export default useNewDiscussionForm;
