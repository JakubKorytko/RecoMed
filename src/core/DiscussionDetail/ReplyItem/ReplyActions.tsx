import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import styles from './styles';
import type { ReplyActionsProps } from '#app/DiscussionDetail/ReplyItem/types';

function ReplyActions({
  onLike,
  isLiked,
  likesCount,
  reply,
  onReport,
  onReply,
  handleViewHistory,
  handleEditReply,
  handleDeleteReply,
}: ReplyActionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();

  return (
    <View style={styles.actions}>
      <TouchableOpacity style={styles.action} onPress={onLike}>
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={16}
          color={isLiked ? colors.error : colors.neutral[400]}
        />
        <Text
          style={[
            styles.actionText,
            { color: colors.text.tertiary },
            isLiked && { color: colors.error },
          ]}
        >
          {likesCount}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.action} onPress={onReply}>
        <Ionicons
          name="chatbubble-outline"
          size={16}
          color={colors.neutral[400]}
        />
        <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
          {content('discussions.reply')}
        </Text>
      </TouchableOpacity>
      {reply.isEdited && (
        <TouchableOpacity
          style={styles.action}
          onPress={() => {
            void handleViewHistory();
          }}
        >
          <Ionicons name="time-outline" size={16} color={colors.neutral[400]} />
          <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
            {content('discussions.edited')}
          </Text>
        </TouchableOpacity>
      )}
      {currentUser?.id === reply.author.id && (
        <>
          <TouchableOpacity style={styles.action} onPress={handleDeleteReply}>
            <Ionicons name="trash-outline" size={16} color={colors.error} />
            <Text style={[styles.actionText, { color: colors.error }]}>
              {content('discussions.delete')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.action}
            onPress={() => {
              handleEditReply(reply.id, reply.content);
            }}
          >
            <Ionicons
              name="pencil-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
              {content('cases.edit')}
            </Text>
          </TouchableOpacity>
        </>
      )}
      <TouchableOpacity style={styles.action} onPress={onReport}>
        <Ionicons name="flag-outline" size={16} color={colors.neutral[400]} />
        <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
          {content('discussions.report')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default ReplyActions;
