import { Ionicons } from '@expo/vector-icons';
import React, { useLayoutEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Card from '@components/Card';
import Avatar from '@components/Avatar';
import CommentOrReplyEditor from '@components/CommentOrReplyEditor';
import MeasuredRepliesExpandSection from '@components/MeasuredRepliesExpandSection';
import { formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import CommentActions from '#app/Cases/CaseComments/CommentActions';
import { countNestedCaseReplies } from '#app/Cases/CaseComments/helpers';
import { useCaseCommentScroll } from '@src/context/CaseCommentScrollContext';
import styles from './styles';
import type { CommentThreadProps } from '#app/Cases/CaseComments/types';

function CommentThread({
  comment,
  caseId,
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
}: CommentThreadProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { currentUser } = useDataBank();
  const router = useAppRouter();
  const commentScroll = useCaseCommentScroll();
  const [threadRoot, setThreadRoot] = useState<View | null>(null);

  const commentId = comment.id.toString();
  const isLiked =
    likedComments[commentId] ??
    Boolean(comment.likedBy?.some((user) => user.id === currentUser?.id));
  const likesCount = likeCounts[commentId] ?? comment.likes;

  const nestedReplyCount = comment.replies?.length
    ? countNestedCaseReplies(comment.replies)
    : 0;

  useLayoutEffect(() => {
    if (
      commentScroll?.targetCommentId !== comment.id ||
      !commentScroll.scrollView ||
      !threadRoot
    ) {
      return;
    }
    const { scrollView, clearScrollTarget } = commentScroll;
    const scrollTarget = () => {
      const relative = scrollView.getNativeScrollRef();
      if (!relative) {
        scrollView.scrollToEnd({ animated: true });
        clearScrollTarget();
        return;
      }
      threadRoot.measureLayout(
        relative,
        (_x, y) => {
          scrollView.scrollTo({
            y: Math.max(0, y - 12),
            animated: true,
          });
          clearScrollTarget();
        },
        () => {
          scrollView.scrollToEnd({ animated: true });
          clearScrollTarget();
        },
      );
    };
    const frame = requestAnimationFrame(scrollTarget);
    return () => cancelAnimationFrame(frame);
  }, [comment.id, commentScroll, threadRoot]);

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
      <Card style={[styles.commentCard, commentCardExtraStyle]}>
        <View style={styles.commentHeader}>
          <TouchableOpacity
            style={styles.commentAuthor}
            onPress={() => router.push(`/physicians/${comment.author.id}`)}
          >
            <Avatar
              name={comment.author.name}
              uri={comment.author.avatar}
              size="sm"
            />
            <View style={styles.commentAuthorInfo}>
              <Text
                style={[
                  styles.commentAuthorName,
                  { color: colors.text.primary },
                ]}
              >
                {comment.author.name}
              </Text>
              <Text
                style={[styles.commentTime, { color: colors.text.tertiary }]}
              >
                {formatDateAndTime(comment.createdAt, 'date', locale)}
              </Text>
            </View>
          </TouchableOpacity>
          {comment.isAcceptedAnswer && (
            <View
              style={[
                styles.acceptedBadge,
                { backgroundColor: colors.success + '15' },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={14}
                color={colors.success}
              />
              <Text style={[styles.acceptedText, { color: colors.success }]}>
                {content('cases.accepted')}
              </Text>
            </View>
          )}
        </View>
        {comment.replyToAuthorName && comment.replyToExcerpt ? (
          <View
            style={[
              styles.quoteBox,
              {
                backgroundColor: colors.primary[500] + '10',
                borderLeftColor: colors.primary[500],
              },
            ]}
          >
            <Text style={[styles.quoteAuthor, { color: colors.text.tertiary }]}>
              {comment.replyToAuthorName}
            </Text>
            <Text style={[styles.quoteText, { color: colors.text.secondary }]}>
              {comment.replyToExcerpt}
            </Text>
          </View>
        ) : null}
        <Text style={[styles.commentContent, { color: colors.text.secondary }]}>
          {comment.content}
        </Text>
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
              />
            ))
          }
        />
      ) : null}
    </View>
  );
}

export default CommentThread;
