import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import RevisionHistoryModal from '@components/RevisionHistoryModal';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import CommentThread from '#app/Cases/CaseComments/CommentThread';
import AnimatedListItem from '@components/AnimatedListItem';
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
  const { content } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const [initialIds] = useState(
    () => new Set(caseData.comments.map((comment) => comment.id)),
  );
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>(
    {},
  );
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState('');
  const [historyVisible, setHistoryVisible] = useState(false);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);
  const [sort, setSort] = useState<'oldest' | 'top'>('oldest');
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

  const handleAccept = async (commentId: number) => {
    const result = await callAPI('cases$acceptComment', {
      params: { caseId: caseData.id.toString() },
      body: { commentId },
    });
    if (result.status !== APIStatus.success) {
      showModal({
        title: content('common.error'),
        message: content('cases.acceptFailed'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    await onCommentsChanged();
  };

  const canAccept =
    currentUser?.id === caseData.author.id || currentUser?.role === 'admin';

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

  const sortedComments = [...caseData.comments].sort((a, b) => {
    if (a.isAcceptedAnswer !== b.isAcceptedAnswer) {
      return a.isAcceptedAnswer ? -1 : 1;
    }
    return sort === 'top' ? b.likes - a.likes : 0;
  });

  return (
    <>
      <View style={styles.commentsSection}>
        <View style={styles.commentsHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
            {content('cases.comments', countComments(caseData.comments))}
          </Text>
          {caseData.comments.length > 1 ? (
            <View style={styles.sortRow}>
              {(['oldest', 'top'] as const).map((option) => (
                <TouchableOpacity key={option} onPress={() => setSort(option)}>
                  <Text
                    style={[
                      styles.sortOption,
                      {
                        color:
                          sort === option
                            ? colors.primary[500]
                            : colors.text.tertiary,
                      },
                    ]}
                  >
                    {content(
                      option === 'oldest'
                        ? 'cases.sortOldest'
                        : 'cases.sortTop',
                    )}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
        </View>
        {caseData.comments.length === 0 ? (
          <View style={styles.emptyCommentsBox}>
            <Ionicons
              name="chatbubbles-outline"
              size={32}
              color={colors.text.tertiary}
            />
            <Text
              style={[styles.emptyComments, { color: colors.text.secondary }]}
            >
              {content('cases.noCommentsYet')}
            </Text>
          </View>
        ) : null}
        {sortedComments.map((comment: APITypes.Cases.CaseComment, index) => (
          <AnimatedListItem
            key={comment.id}
            index={initialIds.has(comment.id) ? index : 0}
            cascade
            animateLayout={false}
          >
            <CommentThread
              caseAuthorId={caseData.author.id}
              comment={comment}
              caseId={caseData.id}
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
              onAccept={
                canAccept
                  ? (id) => {
                      void handleAccept(id);
                    }
                  : undefined
              }
            />
          </AnimatedListItem>
        ))}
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
