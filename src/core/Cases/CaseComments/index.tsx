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
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI } from '@api';
import styles from './styles';
import type { APITypes } from '@api';

function CaseComments({
  caseData,
  onReply,
  onReport,
  onCommentsChanged: _onCommentsChanged,
}: {
  caseData: APITypes.Cases.MedicalCase;
  onReply: (
    commentId: string,
    authorName: string,
    commentContent: string,
  ) => void;
  onReport: (
    targetType: 'case_comment',
    targetId: number,
    targetAuthorId?: number,
  ) => void;
  onCommentsChanged: () => Promise<void>;
}) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { currentUser } = useDataBank();
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>(
    {},
  );
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const router = useRouter();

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

  return (
    <View style={styles.commentsSection}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('cases.comments', caseData.comments.length)}
      </Text>
      {caseData.comments.map((comment: APITypes.Cases.CaseComment) =>
        (() => {
          const commentId = comment.id.toString();
          const isLiked =
            likedComments[commentId] ??
            Boolean(
              comment.likedBy?.some((user) => user.id === currentUser?.id),
            );
          const likesCount = likeCounts[commentId] ?? comment.likes;
          return (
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
                      style={[
                        styles.commentTime,
                        { color: colors.text.tertiary },
                      ]}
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
                    <Text
                      style={[styles.acceptedText, { color: colors.success }]}
                    >
                      {content('cases.accepted')}
                    </Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.commentContent,
                  { color: colors.text.secondary },
                ]}
              >
                {comment.replyToAuthorName && comment.replyToExcerpt ? (
                  <Text
                    style={[
                      styles.quoteInline,
                      {
                        color: colors.text.tertiary,
                        backgroundColor: colors.background.tertiary,
                      },
                    ]}
                  >
                    {`${comment.replyToAuthorName}: "${comment.replyToExcerpt}"\n`}
                  </Text>
                ) : null}
                {comment.content}
              </Text>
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
                    onReply(
                      comment.id.toString(),
                      comment.author.name,
                      comment.content,
                    )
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
                <TouchableOpacity
                  style={styles.commentAction}
                  onPress={() =>
                    onReport('case_comment', comment.id, comment.author.id)
                  }
                >
                  <Ionicons
                    name="flag-outline"
                    size={16}
                    color={colors.neutral[400]}
                  />
                  <Text
                    style={[
                      styles.commentActionText,
                      { color: colors.text.tertiary },
                    ]}
                  >
                    {content('discussions.report')}
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          );
        })(),
      )}
    </View>
  );
}

CaseComments.Input = CommentInput;

export default CaseComments;
