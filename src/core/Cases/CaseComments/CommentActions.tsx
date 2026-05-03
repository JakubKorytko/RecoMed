import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import styles from './styles';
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
}: CommentActionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();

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
      {currentUser?.id === comment.author.id && (
        <>
          <TouchableOpacity
            style={styles.commentAction}
            onPress={() => handleEditComment(comment.id, comment.content)}
          >
            <Ionicons
              name="pencil-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text
              style={[
                styles.commentActionText,
                { color: colors.text.tertiary },
              ]}
            >
              {content('cases.edit')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.commentAction}
            onPress={() => handleDeleteComment(comment.id)}
          >
            <Ionicons name="trash-outline" size={16} color={colors.error} />
            <Text style={[styles.commentActionText, { color: colors.error }]}>
              {content('cases.delete')}
            </Text>
          </TouchableOpacity>
        </>
      )}
      <TouchableOpacity
        style={styles.commentAction}
        onPress={() => onReport('case_comment', comment.id, comment.author.id)}
      >
        <Ionicons name="flag-outline" size={16} color={colors.neutral[400]} />
        <Text
          style={[styles.commentActionText, { color: colors.text.tertiary }]}
        >
          {content('discussions.report')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default CommentActions;
