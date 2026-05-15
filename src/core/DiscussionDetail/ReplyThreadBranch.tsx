import React from 'react';
import { View } from 'react-native';
import ReplyItem from '#app/DiscussionDetail/ReplyItem';
import MeasuredRepliesExpandSection from '@components/MeasuredRepliesExpandSection';
import { useContent } from '@src/context/ContentContext';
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

  const local = replyLikeState[reply.id] ?? {
    likes: reply.likes,
    liked: false,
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
    <View style={[depth > 0 ? styles.replyThread : null]}>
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
