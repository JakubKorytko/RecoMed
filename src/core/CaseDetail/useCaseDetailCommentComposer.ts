import { useRef, useState } from 'react';
import type { CommentPostedPayload } from './types';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

function useCaseDetailCommentComposer(
  onCommentPosted?: (payload: CommentPostedPayload) => void,
) {
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [scrollView, setScrollViewState] = useState<ScrollViewRef | null>(null);
  // eslint-disable-next-line no-restricted-syntax -- ScrollView instance for imperative scrollToEnd without stale closures
  const scrollViewRef = useRef<ScrollViewRef | null>(null);
  const [postScrollCommentId, setPostScrollCommentId] = useState<number | null>(
    null,
  );

  const setScrollView = (v: ScrollViewRef | null) => {
    scrollViewRef.current = v;
    setScrollViewState(v);
  };

  const clearPostScrollComment = () => setPostScrollCommentId(null);

  const setReplyingToAndScroll = (next: ReplyingTo | null) => {
    setReplyingTo(next);
    if (next !== null) {
      queueMicrotask(() => {
        requestAnimationFrame(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        });
      });
    }
  };

  const onCommentPostedFromInput = (payload: CommentPostedPayload) => {
    onCommentPosted?.(payload);
    setPostScrollCommentId(payload.commentId);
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
