import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import Card from '@components/Card';
import Avatar from '@components/Avatar';
import { formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { APITypes } from '@api';

function CaseComments({
  caseData,
  onReply,
}: {
  caseData: APITypes.Cases.MedicalCase;
  onReply: (commentId: string, authorName: string) => void;
}) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());
  const router = useRouter();

  const handleCommentLike = (commentId: string) => {
    setLikedComments((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  return (
    <View style={styles.commentsSection}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('cases.comments', caseData.comments.length)}
      </Text>
      {caseData.comments.map((comment: APITypes.Cases.CaseComment) => (
        <Card key={comment.id} style={styles.commentCard}>
          <View style={styles.commentHeader}>
            <TouchableOpacity
              style={styles.commentAuthor}
              onPress={() => router.push(`/physician/${comment.author.id}`)}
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
          <Text
            style={[styles.commentContent, { color: colors.text.secondary }]}
          >
            {comment.content}
          </Text>
          <View style={styles.commentActions}>
            <TouchableOpacity
              style={styles.commentAction}
              onPress={() => handleCommentLike(comment.id.toString())}
            >
              <Ionicons
                name={
                  likedComments.has(comment.id.toString())
                    ? 'heart'
                    : 'heart-outline'
                }
                size={16}
                color={
                  likedComments.has(comment.id.toString())
                    ? colors.error
                    : colors.neutral[400]
                }
              />
              <Text
                style={[
                  styles.commentActionText,
                  { color: colors.text.tertiary },
                  likedComments.has(comment.id.toString()) && {
                    color: colors.error,
                  },
                ]}
              >
                {comment.likes +
                  (likedComments.has(comment.id.toString()) ? 1 : 0)}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.commentAction}
              onPress={() =>
                onReply(comment.id.toString(), comment.author.name)
              }
            >
              <Ionicons
                name="chatbubble-outline"
                size={16}
                color={colors.neutral[400]}
              />
              <Text
                style={[
                  styles.commentActionText,
                  { color: colors.text.tertiary },
                ]}
              >
                {content('cases.reply')}
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
      ))}
    </View>
  );
}

CaseComments.Input = CommentInput;

export default CaseComments;
