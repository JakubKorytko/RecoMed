import { APIStatus, callAPI, useAPI } from '@api';

type UseSavedPostParams = {
  targetType: 'case' | 'discussion';
  targetId: string | number;
};

function useSavedPost({ targetType, targetId }: UseSavedPostParams) {
  const { value: saved, revalidate } = useAPI('user$getSavedPosts', {
    placeholder: [],
  });
  const isSaved = saved.some(
    (post) =>
      post.targetType === targetType && post.targetId === Number(targetId),
  );

  const toggleSaved = async () => {
    const params = { targetType, targetId: String(targetId) };
    const result = isSaved
      ? await callAPI('user$unsavePost', { params, body: undefined })
      : await callAPI('user$savePost', { params, body: undefined });
    if (result.status === APIStatus.success) {
      await revalidate();
    }
  };

  return { isSaved, toggleSaved };
}

export default useSavedPost;
