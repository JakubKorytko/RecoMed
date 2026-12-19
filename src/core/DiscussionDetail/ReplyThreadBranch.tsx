import React, { useState } from 'react';
import { View } from 'react-native';
import ReplyItem from '#app/DiscussionDetail/ReplyItem';
import MeasuredRepliesExpandSection from '@components/MeasuredRepliesExpandSection';
import { useContent } from '@src/context/ContentContext';
import { useDiscussionReplyScroll } from '@src/context/DiscussionReplyScrollContext';
import {
  useOptionalMeasuredRepliesExpandRegistry,
  discussionRepliesExpandKey,
  useScrollToThreadTarget,
} from '@src/context/MeasuredRepliesExpandRegistry';
import ReplyAvatars from '#app/Cases/CaseComments/ReplyAvatars';
import styles from '#app/DiscussionDetail/styles';
import { countNestedReplyBranches } from '#app/DiscussionDetail/helpers';
import type { ReplyThreadBranchProps } from '#app/DiscussionDetail/types';

function ReplyThreadBranch({
  reply,
  depth,
  discussionId,
  replyLikeState,
  onReplyLike,
  onReplyTo,
  onReportReply,
  onReplyChanged,
}: ReplyThreadBranchProps) {
  const { content } = useContent();
  const replyScroll = useDiscussionReplyScroll();
  const expandRegistry = useOptionalMeasuredRepliesExpandRegistry();
  const [threadRoot, setThreadRoot] = useState<View | null>(null);
  const parentExpandKey =
    reply.parent !== null && reply.parent !== undefined
      ? discussionRepliesExpandKey(discussionId, reply.parent)
      : null;

  useScrollToThreadTarget({
    threadId: reply.id,
    scrollContext: replyScroll
      ? {
          scrollView: replyScroll.scrollView,
          getScrollOffset: replyScroll.getScrollOffset,
          targetId: replyScroll.targetReplyId,
          clearScrollTarget: replyScroll.clearScrollTarget,
        }
      : null,
    threadRoot,
    parentExpandKey:
      replyScroll?.targetReplyId === reply.id ? parentExpandKey : null,
    expandRegistry,
  });

  const local = replyLikeState[reply.id] ?? {
    likes: reply.likes,
    liked: reply.liked,
  };

  const childCount =
    reply.children.length > 0 ? countNestedReplyBranches(reply.children) : 0;

  const renderChildBranches = () =>
    reply.children.map((child) => (
      <ReplyThreadBranch
        key={child.id}
        reply={child}
        depth={depth + 1}
        discussionId={discussionId}
        replyLikeState={replyLikeState}
        onReplyLike={onReplyLike}
        onReplyTo={onReplyTo}
        onReportReply={onReportReply}
        onReplyChanged={onReplyChanged}
      />
    ));

  return (
    <View
      ref={setThreadRoot}
      collapsable={false}
      style={[depth > 0 ? styles.replyThread : null]}
    >
      <ReplyItem
        reply={reply}
        hasNestedReplies={reply.children.length > 0}
        isLiked={local.liked}
        likesCount={local.likes}
        onLike={() => {
          void onReplyLike(reply);
        }}
        onReply={() => onReplyTo(reply)}
        onReport={() => onReportReply(reply)}
        onReplyChanged={onReplyChanged}
        discussionId={discussionId}
      />
      {reply.children.length > 0 ? (
        <MeasuredRepliesExpandSection
          storageKey={`discussion-${discussionId}-${reply.id}`}
          nested={depth > 0}
          leading={<ReplyAvatars replies={reply.children} />}
          labelWhenExpanded={content('discussions.hideReplies')}
          labelWhenCollapsed={content(
            'discussions.showRepliesWithCount',
            childCount,
          )}
          renderBody={renderChildBranches}
        />
      ) : null}
    </View>
  );
}

export default ReplyThreadBranch;
