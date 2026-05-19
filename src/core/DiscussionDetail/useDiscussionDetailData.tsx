import React, { useState } from 'react';
import { APIStatus, callAPI, APISessionCache } from '@api';
import ReplyThreadBranch from '#app/DiscussionDetail/ReplyThreadBranch';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import type { APITypes } from '@api';
import type {
  DiscussionDetailData,
  ReplyingTo,
  ReplyLikeState,
  ThreadedReply,
  DiscussionDetailDataArgs,
  LocalLikeState,
} from './types';

const getThreadedReplies = (
  discussion: APITypes.Discussions.Discussion | null | undefined,
) => {
  if (!discussion) {
    return [];
  }
  const nodes = new Map<number, ThreadedReply>();
  const roots: ThreadedReply[] = [];
  discussion.replies.forEach((reply) =>
    nodes.set(reply.id, { ...reply, children: [] }),
  );
  discussion.replies.forEach((reply) => {
    const node = nodes.get(reply.id);
    if (!node) return;
    const parentId = reply.parent ?? null;
    if (parentId !== null && nodes.has(parentId)) {
      nodes.get(parentId)?.children.push(node);
      return;
    }
    roots.push(node);
  });
  return roots;
};

function useDiscussionDetailData({
  discussion,
  currentUserId,
  id,
  revalidateDiscussion,
  onReplyPosted,
  setReportTarget,
  onScrollToReplyInput,
  onAfterReplyPosted,
}: DiscussionDetailDataArgs): DiscussionDetailData {
  const [newReply, setNewReply] = useState('');
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [replyLikeState, setReplyLikeState] = useState<ReplyLikeState>({});
  const [localLikeState, setLocalLikeState] = useState<LocalLikeState>(null);
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const threadedReplies = getThreadedReplies(discussion);

  if (!discussion) {
    return { bodyProps: null };
  }

  const isLiked =
    localLikeState?.liked ??
    Boolean(discussion.likedBy?.some((user) => user.id === currentUserId));
  const likesCount = localLikeState?.likes ?? discussion.likes;

  const handleLike = async () => {
    const result = await callAPI('discussions$likeDiscussion', {
      params: { discussionId: discussion.id.toString() },
      body: undefined,
    });
    if (result.status === APIStatus.success && result.value) {
      setLocalLikeState({
        likes: result.value.likes,
        liked: Boolean(result.value.liked),
      });
      return;
    }
    showModal({
      title: content('discussions.new.discussionFailedTitle'),
      message: content('discussions.new.discussionFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleReply = async () => {
    if (!newReply.trim()) return;
    const result = await callAPI('discussions$addReply', {
      params: { discussionId: id },
      body: {
        content: newReply,
        parentReplyId: replyingTo?.id,
        replyToAuthorName: replyingTo?.name,
        replyToExcerpt: replyingTo?.excerpt,
      },
    });
    if (result.status !== APIStatus.success || !result.value) {
      showModal({
        title: content('discussions.new.discussionFailedTitle'),
        message: content('discussions.new.discussionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    setNewReply('');
    setReplyingTo(null);
    onReplyPosted?.(result.value, replyingTo?.id ?? null);
    APISessionCache.invalidateDiscussionDetail(id);
    void revalidateDiscussion();
    onAfterReplyPosted?.();
  };

  const handleReplyToReply = (reply: APITypes.Discussions.DiscussionReply) => {
    setReplyingTo({
      id: reply.id,
      name: reply.author.name,
      excerpt: reply.content.replace(/\s+/g, ' ').trim(),
    });
    onScrollToReplyInput?.();
  };

  const handleReplyLike = async (
    reply: APITypes.Discussions.DiscussionReply,
  ) => {
    const result = await callAPI('discussions$likeReply', {
      params: { discussionId: id },
      body: { replyId: reply.id },
    });
    if (result.status !== APIStatus.success || !result.value) return;
    const likeResult = result.value;
    setReplyLikeState((prev) => ({
      ...prev,
      [reply.id]: { likes: likeResult.likes, liked: Boolean(likeResult.liked) },
    }));
  };

  const renderReply = (reply: ThreadedReply): React.ReactNode => (
    <ReplyThreadBranch
      key={reply.id}
      reply={reply}
      depth={0}
      discussionId={discussion.id}
      replyLikeState={replyLikeState}
      onReplyLike={(r) => {
        void handleReplyLike(r);
      }}
      onReplyTo={handleReplyToReply}
      onReportReply={(r) =>
        setReportTarget({
          targetType: 'discussion_reply',
          targetId: r.id,
          targetAuthorId: r.author.id,
        })
      }
      onReplyChanged={revalidateDiscussion}
    />
  );

  return {
    bodyProps: {
      discussion,
      threadedReplies,
      likesCount,
      isLiked,
      newReply,
      replyingTo,
      setNewReply,
      renderReply,
      handleLike,
      handleReply,
      setReplyingTo,
      setReportTarget,
    },
  };
}

export default useDiscussionDetailData;
