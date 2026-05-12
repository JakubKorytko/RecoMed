import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import Card from '@components/Card';
import Avatar from '@components/Avatar';
import RevisionHistoryModal from '@components/RevisionHistoryModal';
import { formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import CommentOrReplyEditor from '@components/CommentOrReplyEditor';
import CommentActions from '#app/Cases/CaseComments/CommentActions';
import styles from './styles';
import type { HistoryEntry } from '@src/types/misc';
import type { CaseCommentsProps } from '#app/Cases/CaseComments/types';
import type { APITypes } from '@api';

function CaseComments({
  caseData,
  onReply,
  onReport,
  onCommentsChanged,
}: CaseCommentsProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>(
    {},
  );
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState('');
  const [historyVisible, setHistoryVisible] = useState(false);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);
  const router = useRouter();
  const countComments = (comments: APITypes.Cases.CaseComment[]): number =>
    comments.reduce(
      (total, comment) => total + 1 + countComments(comment.replies ?? []),
      0,
    );

  const handleCommentLike = async (commentId: string) => {
    const result = await callAPI('cases$likeComment', {
      params: { caseId: caseData.id.toString() },
      body: { commentId: Number(commentId) },
    });
    if (result.status !== APIStatus.success || !result.value) {
      return;
    }
    const likeResult = result.value;
    setLikeCounts((prev) => ({ ...prev, [commentId]: likeResult.likes }));
    setLikedComments((prev) => ({
      ...prev,
      [commentId]: Boolean(likeResult.liked),
    }));
  };

  const handleEditComment = (commentId: number, currentContent: string) => {
    setEditingCommentId(commentId);
    setEditingContent(currentContent);
  };

  const handleDeleteComment = (commentId: number) => {
    console.log('deleteComment', commentId);

    showModal({
      title: content('common.confirm'),
      message: content('cases.confirmDelete'),
      icon: 'trash' as const,
      iconColor: colors.error,
      buttons: [
        {
          text: content('cases.delete'),
          style: 'destructive',
          onPress: () => {
            void (async () => {
              const result = await callAPI('cases$deleteComment', {
                params: { caseId: caseData.id.toString() },
                body: { commentId, reasonSource: 'self_delete' },
              });
              if (result.status === APIStatus.success) {
                await onCommentsChanged();
              } else {
                showModal({
                  title: content('common.error'),
                  message: content('cases.errorDeleting'),
                  icon: 'alert-circle-outline',
                  iconColor: colors.error,
                  buttons: [{ text: content('common.ok'), primary: true }],
                });
              }
            })();
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleViewHistory = async (commentId: number) => {
    const result = await callAPI('cases$getCommentHistory', {
      caseId: caseData.id.toString(),
      commentId: commentId.toString(),
    });
    if (result.status === APIStatus.success && result.value) {
      const { revisions = [] } = result.value;
      const entries = revisions.map((rev, idx) => ({
        id: idx,
        editor: rev.editor,
        createdAt: rev.createdAt,
        beforeLabel: 'Previous',
        afterLabel: 'Current',
        beforeValue: rev.previousContent,
        afterValue: rev.newContent,
      }));
      setHistoryEntries(entries);
      setHistoryVisible(true);
    }
  };

  const renderComment = (
    comment: APITypes.Cases.CaseComment,
    depth = 0,
  ): React.ReactNode => {
    const commentId = comment.id.toString();
    const isLiked =
      likedComments[commentId] ??
      Boolean(comment.likedBy?.some((user) => user.id === currentUser?.id));
    const likesCount = likeCounts[commentId] ?? comment.likes;

    return (
      <View
        key={comment.id}
        style={[styles.commentThread, depth > 0 ? styles.replyThread : null]}
      >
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
              <Text
                style={[styles.quoteAuthor, { color: colors.text.tertiary }]}
              >
                {comment.replyToAuthorName}
              </Text>
              <Text
                style={[styles.quoteText, { color: colors.text.secondary }]}
              >
                {comment.replyToExcerpt}
              </Text>
            </View>
          ) : null}
          <Text
            style={[styles.commentContent, { color: colors.text.secondary }]}
          >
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
              caseOrDiscussionId={caseData.id}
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
            {comment.replies.map((reply) => renderComment(reply, depth + 1))}
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <>
      <View style={styles.commentsSection}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('cases.comments', countComments(caseData.comments))}
        </Text>
        {caseData.comments.map((comment: APITypes.Cases.CaseComment) =>
          renderComment(comment),
        )}
      </View>

      {/* History modal */}
      <RevisionHistoryModal
        visible={historyVisible}
        title={content('cases.history')}
        entries={historyEntries}
        onClose={() => setHistoryVisible(false)}
      />
    </>
  );
}

CaseComments.Input = CommentInput;

export default CaseComments;
