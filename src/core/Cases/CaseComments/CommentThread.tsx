import React, { useState } from 'react';
import { Text, View } from 'react-native';
import WrappingBodyText from '@components/WrappingBodyText';
import Card from '@components/Card';
import CommentOrReplyEditor from '@components/CommentOrReplyEditor';
import MeasuredRepliesExpandSection from '@components/MeasuredRepliesExpandSection';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import CommentHeader from '#app/Cases/CaseComments/CommentHeader';
import ReplyAvatars from '#app/Cases/CaseComments/ReplyAvatars';
import CommentActions from '#app/Cases/CaseComments/CommentActions';
import { countNestedCaseReplies } from '#app/Cases/CaseComments/helpers';
import { useCaseCommentScroll } from '@src/context/CaseCommentScrollContext';
import {
  useOptionalMeasuredRepliesExpandRegistry,
  caseRepliesExpandKey,
  useScrollToThreadTarget,
} from '@src/context/MeasuredRepliesExpandRegistry';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CommentThreadProps } from '#app/Cases/CaseComments/types';

function CommentThread({
  comment,
  caseId,
  caseAuthorId,
  depth = 0,
  likedComments,
  likeCounts,
  editingCommentId,
  editingContent,
  setEditingCommentId,
  setEditingContent,
  onReply,
  onReport,
  onCommentsChanged,
  handleCommentLike,
  handleEditComment,
  handleDeleteComment,
  handleViewHistory,
  onAccept,
}: CommentThreadProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const commentScroll = useCaseCommentScroll();
  const expandRegistry = useOptionalMeasuredRepliesExpandRegistry();
  const [threadRoot, setThreadRoot] = useState<View | null>(null);
  const parentExpandKey =
    comment.parent !== null && comment.parent !== undefined
      ? caseRepliesExpandKey(caseId, comment.parent)
      : null;

  const commentId = comment.id.toString();
  const isLiked = likedComments[commentId] ?? comment.liked;
  const likesCount = likeCounts[commentId] ?? comment.likes;

  const nestedReplyCount = comment.replies?.length
    ? countNestedCaseReplies(comment.replies)
    : 0;

  useScrollToThreadTarget({
    threadId: comment.id,
    scrollContext: commentScroll
      ? {
          scrollView: commentScroll.scrollView,
          getScrollOffset: commentScroll.getScrollOffset,
          targetId: commentScroll.targetCommentId,
          clearScrollTarget: commentScroll.clearScrollTarget,
        }
      : null,
    threadRoot,
    parentExpandKey:
      commentScroll?.targetCommentId === comment.id ? parentExpandKey : null,
    expandRegistry,
  });

  let commentCardExtraStyle: { marginBottom: number } | undefined;
  if (comment.replies && comment.replies.length > 0) {
    commentCardExtraStyle = styles.commentCardTightBottom;
  } else if (depth > 0) {
    commentCardExtraStyle = styles.commentCardNested;
  }

  return (
    <View
      ref={setThreadRoot}
      collapsable={false}
      style={[styles.commentThread, depth > 0 ? styles.replyThread : null]}
    >
      <Card
        variant="flat"
        style={[
          styles.commentCard,
          commentCardExtraStyle,
          comment.isAcceptedAnswer
            ? [
                styles.commentCardAccepted,
                {
                  borderColor: withAlpha(colors.success, 'intense'),
                  backgroundColor: withAlpha(colors.success, 'subtle'),
                },
              ]
            : null,
        ]}
      >
        <CommentHeader comment={comment} caseAuthorId={caseAuthorId} />
        {comment.replyToAuthorName && comment.replyToExcerpt ? (
          <View
            style={[
              styles.quoteBox,
              {
                backgroundColor: withAlpha(colors.primary[500], 'subtle'),
                borderLeftColor: colors.primary[500],
              },
            ]}
          >
            <Text style={[styles.quoteAuthor, { color: colors.text.tertiary }]}>
              {comment.replyToAuthorName}
            </Text>
            <WrappingBodyText
              style={[styles.quoteText, { color: colors.text.secondary }]}
            >
              {comment.replyToExcerpt}
            </WrappingBodyText>
          </View>
        ) : null}
        <WrappingBodyText
          style={[styles.commentContent, { color: colors.text.secondary }]}
        >
          {comment.content}
        </WrappingBodyText>
        <CommentActions
          comment={comment}
          handleCommentLike={handleCommentLike}
          handleEditComment={handleEditComment}
          handleDeleteComment={handleDeleteComment}
          likesCount={likesCount}
          onReply={onReply}
          onReport={onReport}
          isLiked={isLiked}
          handleViewHistory={handleViewHistory}
          onAccept={onAccept}
        />

        {editingCommentId === comment.id ? (
          <CommentOrReplyEditor
            caseOrDiscussionId={caseId}
            replyOrCommentId={editingCommentId}
            setReplyOrCommentId={setEditingCommentId}
            setEditingContent={setEditingContent}
            editingContent={editingContent}
            onChanged={onCommentsChanged}
            type="comment"
          />
        ) : null}
      </Card>

      {comment.replies?.length ? (
        <MeasuredRepliesExpandSection
          storageKey={`case-${caseId}-${comment.id}`}
          nested={depth > 0}
          leading={<ReplyAvatars replies={comment.replies ?? []} />}
          labelWhenExpanded={content('cases.hideReplies')}
          labelWhenCollapsed={content(
            'cases.showRepliesWithCount',
            nestedReplyCount,
          )}
          renderBody={() =>
            comment.replies!.map((reply) => (
              <CommentThread
                key={reply.id}
                comment={reply}
                caseId={caseId}
                caseAuthorId={caseAuthorId}
                depth={depth + 1}
                likedComments={likedComments}
                likeCounts={likeCounts}
                editingCommentId={editingCommentId}
                editingContent={editingContent}
                setEditingCommentId={setEditingCommentId}
                setEditingContent={setEditingContent}
                onReply={onReply}
                onReport={onReport}
                onCommentsChanged={onCommentsChanged}
                handleCommentLike={handleCommentLike}
                handleEditComment={handleEditComment}
                handleDeleteComment={handleDeleteComment}
                handleViewHistory={handleViewHistory}
                onAccept={onAccept}
              />
            ))
          }
        />
      ) : null}
    </View>
  );
}

export default CommentThread;
