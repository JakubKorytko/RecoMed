import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import styles from './styles';
import type { ModalButton } from '@components/CustomModal/types';
import type { CommentActionsProps } from '#app/Cases/CaseComments/types';

function CommentActions({
  comment,
  handleCommentLike,
  handleEditComment,
  handleDeleteComment,
  likesCount,
  isLiked,
  handleViewHistory,
  onReport,
  onReply,
  onAccept,
}: CommentActionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();

  const openMenu = () => {
    const isOwn = currentUser?.id === comment.author.id;
    const buttons: ModalButton[] = [];
    if (isOwn) {
      buttons.push({
        text: content('cases.edit'),
        onPress: () => handleEditComment(comment.id, comment.content),
      });
      buttons.push({
        text: content('cases.delete'),
        style: 'destructive',
        onPress: () => handleDeleteComment(comment.id),
      });
    }
    if (onAccept) {
      buttons.push({
        text: content(
          comment.isAcceptedAnswer
            ? 'cases.unmarkAccepted'
            : 'cases.markAccepted',
        ),
        onPress: () => onAccept(comment.id),
      });
    }
    buttons.push({
      text: content('discussions.report'),
      onPress: () => onReport('case_comment', comment.id, comment.author.id),
    });
    buttons.push({ text: content('common.cancel'), style: 'cancel' });
    showModal({ title: content('cases.moreActions'), buttons });
  };

  return (
    <View style={styles.commentActions}>
      <TouchableOpacity
        style={styles.commentAction}
        onPress={() => {
          void handleCommentLike(comment.id.toString());
        }}
      >
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={16}
          color={isLiked ? colors.error : colors.neutral[400]}
        />
        <Text
          style={[
            styles.commentActionText,
            { color: colors.text.tertiary },
            isLiked && {
              color: colors.error,
            },
          ]}
        >
          {likesCount}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.commentAction}
        onPress={() =>
          onReply(comment.id.toString(), comment.author.name, comment.content)
        }
      >
        <Ionicons
          name="chatbubble-outline"
          size={16}
          color={colors.neutral[400]}
        />
        <Text
          style={[styles.commentActionText, { color: colors.text.tertiary }]}
        >
          {content('cases.reply')}
        </Text>
      </TouchableOpacity>
      {comment.isEdited && (
        <TouchableOpacity
          style={styles.commentAction}
          onPress={() => {
            void handleViewHistory(comment.id);
          }}
        >
          <Ionicons name="time-outline" size={16} color={colors.neutral[400]} />
          <Text
            style={[styles.commentActionText, { color: colors.text.tertiary }]}
          >
            {content('cases.edited')}
          </Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        style={styles.commentAction}
        accessibilityLabel={content('cases.moreActions')}
        onPress={openMenu}
      >
        <Ionicons
          name="ellipsis-horizontal"
          size={16}
          color={colors.neutral[400]}
        />
      </TouchableOpacity>
    </View>
  );
}

export default CommentActions;
