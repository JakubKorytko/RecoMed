import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import WrappingBodyText from '@components/WrappingBodyText';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import META_SEPARATOR from '@src/constants/separators';
import { APIStatus, callAPI } from '@api';
import RevisionHistoryModal from '@components/RevisionHistoryModal';
import { useModal } from '@src/context/ModalContext';
import CommentOrReplyEditor from '@components/CommentOrReplyEditor';
import ReplyActions from '#app/DiscussionDetail/ReplyItem/ReplyActions';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { HistoryEntry } from '@src/types/misc';
import type { ReplyItemProps } from './types';

function ReplyItem({
  reply,
  isLiked,
  likesCount,
  onLike,
  onReply,
  onReport,
  onReplyChanged,
  discussionId,
  hasNestedReplies = false,
}: ReplyItemProps & {
  onReplyChanged?: () => Promise<void>;
  discussionId: number;
}) {
  const { specialtyLine } = useSpecialty();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { showModal } = useModal();
  const [editingReplyId, setEditingReplyId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState('');

  const [historyVisible, setHistoryVisible] = useState(false);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);
  const handleEditReply = (replyId: number, currentContent: string) => {
    setEditingReplyId(replyId);
    setEditingContent(currentContent);
  };

  const handleViewHistory = async () => {
    const result = await callAPI('discussions$getReplyHistory', {
      discussionId: discussionId.toString(),
      replyId: reply.id.toString(),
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

  const handleDeleteReply = () => {
    showModal({
      title: content('common.confirm'),
      message: content('discussions.confirmDelete'),
      icon: 'trash' as const,
      iconColor: colors.error,
      buttons: [
        {
          text: content('discussions.delete'),
          style: 'destructive',
          onPress: () => {
            void (async () => {
              const result = await callAPI('discussions$deleteReply', {
                params: { discussionId: discussionId.toString() },
                body: { replyId: reply.id, reasonSource: 'self_delete' },
              });
              if (result.status === APIStatus.success && onReplyChanged) {
                await onReplyChanged();
              } else {
                showModal({
                  title: content('common.error'),
                  message: content('discussions.errorDeleting'),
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

  return (
    <Card
      variant="flat"
      style={[styles.card, hasNestedReplies ? styles.cardTightBottom : null]}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.author}
          onPress={() => router.push(`/physicians/${reply.author.id}`)}
        >
          <Avatar
            name={reply.author.name}
            uri={reply.author.avatar}
            size="sm"
          />
          <View style={styles.authorInfo}>
            <View style={styles.authorRow}>
              <Text style={[styles.authorName, { color: colors.text.primary }]}>
                {reply.author.name}
              </Text>
              {reply.isEdited && (
                <Text
                  style={[styles.editedText, { color: colors.text.tertiary }]}
                >
                  ({content('discussions.edited')})
                </Text>
              )}
            </View>
            <Text
              style={[styles.time, { color: colors.text.tertiary }]}
              numberOfLines={1}
            >
              {specialtyLine(
                reply.author.specialization,
                formatDateAndTime(reply.createdAt, 'relativeDate', locale),
                META_SEPARATOR,
              )}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {reply.replyToAuthorName && reply.replyToExcerpt ? (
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
            {reply.replyToAuthorName}
          </Text>
          <WrappingBodyText
            style={[styles.quoteText, { color: colors.text.secondary }]}
          >
            {reply.replyToExcerpt}
          </WrappingBodyText>
        </View>
      ) : null}
      <WrappingBodyText
        style={[styles.content, { color: colors.text.secondary }]}
      >
        {reply.content}
      </WrappingBodyText>

      <ReplyActions
        onLike={onLike}
        isLiked={isLiked}
        likesCount={likesCount}
        reply={reply}
        onReport={onReport}
        onReply={onReply}
        handleViewHistory={() => void handleViewHistory()}
        handleDeleteReply={handleDeleteReply}
        handleEditReply={handleEditReply}
      />

      {editingReplyId === reply.id ? (
        <CommentOrReplyEditor
          caseOrDiscussionId={discussionId}
          replyOrCommentId={editingReplyId}
          setEditingContent={setEditingContent}
          setReplyOrCommentId={setEditingReplyId}
          editingContent={editingContent}
          onChanged={onReplyChanged}
          type="reply"
        />
      ) : null}

      <RevisionHistoryModal
        visible={historyVisible}
        title={content('discussions.history')}
        entries={historyEntries}
        onClose={() => setHistoryVisible(false)}
      />
    </Card>
  );
}

export default ReplyItem;
