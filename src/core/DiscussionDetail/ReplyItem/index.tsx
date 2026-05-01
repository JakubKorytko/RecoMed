import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';
import type { ReplyItemProps } from './types';

function ReplyItem({
  reply,
  isLiked,
  likesCount,
  onLike,
  onReply,
  onReport,
}: ReplyItemProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, locale } = useContent();

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.author}
          onPress={() => router.push(`/physician/${reply.author.id}`)}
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
            <Text style={[styles.time, { color: colors.text.tertiary }]}>
              {formatDateAndTime(reply.createdAt, 'date', locale)}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {reply.replyToAuthorName && reply.replyToExcerpt ? (
        <View
          style={[
            styles.quoteBox,
            {
              backgroundColor: colors.background.tertiary,
              borderLeftColor: colors.primary[500],
            },
          ]}
        >
          <Text style={[styles.quoteAuthor, { color: colors.text.tertiary }]}>
            {reply.replyToAuthorName}
          </Text>
          <Text style={[styles.quoteText, { color: colors.text.secondary }]}>
            {reply.replyToExcerpt}
          </Text>
        </View>
      ) : null}
      <Text style={[styles.content, { color: colors.text.secondary }]}>
        {reply.content}
      </Text>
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
        <TouchableOpacity style={styles.action} onPress={onReport}>
          <Ionicons name="flag-outline" size={16} color={colors.neutral[400]} />
          <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
            {content('discussions.report')}
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

export default ReplyItem;
