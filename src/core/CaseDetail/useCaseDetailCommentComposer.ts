// eslint-disable-next-line no-restricted-imports -- ScrollView instance for imperative scrollToEnd (avoids stale closures without useCallback)
import { useRef, useState } from 'react';
import type { ScrollView } from 'react-native';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

function useCaseDetailCommentComposer(refreshCase: () => Promise<void>) {
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [scrollView, setScrollViewState] = useState<ScrollView | null>(null);
  const scrollViewRef = useRef<ScrollView | null>(null);
  const [postScrollCommentId, setPostScrollCommentId] = useState<number | null>(
    null,
  );

  const setScrollView = (v: ScrollView | null) => {
    scrollViewRef.current = v;
    setScrollViewState(v);
  };

  const clearPostScrollComment = () => setPostScrollCommentId(null);

  const setReplyingToAndScroll = (next: ReplyingTo | null) => {
    setReplyingTo(next);
    if (next != null) {
      queueMicrotask(() => {
        requestAnimationFrame(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        });
      });
    }
  };

  const onCommentPostedFromInput = async (payload?: { commentId: number }) => {
    await refreshCase();
    if (payload?.commentId != null) {
      setPostScrollCommentId(payload.commentId);
    }
  };

  return {
    replyingTo,
    setReplyingToAndScroll,
    scrollView,
    setScrollView,
    postScrollCommentId,
    clearPostScrollComment,
    onCommentPostedFromInput,
  };
}

export default useCaseDetailCommentComposer;
