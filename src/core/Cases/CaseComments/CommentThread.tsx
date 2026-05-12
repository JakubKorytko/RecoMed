import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import Card from '@components/Card';
import Avatar from '@components/Avatar';
import CommentOrReplyEditor from '@components/CommentOrReplyEditor';
import { formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import CommentActions from '#app/Cases/CaseComments/CommentActions';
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
  const router = useRouter();

  const commentId = comment.id.toString();
  const isLiked =
    likedComments[commentId] ??
    Boolean(comment.likedBy?.some((user) => user.id === currentUser?.id));
  const likesCount = likeCounts[commentId] ?? comment.likes;

  return (
    <View style={[styles.commentThread, depth > 0 ? styles.replyThread : null]}>
      <Card style={styles.commentCard}>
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
        <View style={styles.replyChildren}>
          {comment.replies.map((reply) => (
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
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default CommentThread;
