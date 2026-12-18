import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useAppRouter } from '@navigation';
import { capitalize, formatDateAndTime } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { APITypes } from '@api';

type CommentHeaderProps = {
  comment: APITypes.Cases.CaseComment;
  caseAuthorId: number;
};

function CommentHeader({ comment, caseAuthorId }: CommentHeaderProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const router = useAppRouter();

  return (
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
          <View style={styles.commentNameRow}>
            <Text
              style={[styles.commentAuthorName, { color: colors.text.primary }]}
              numberOfLines={1}
            >
              {comment.author.name}
            </Text>
            {comment.author.id === caseAuthorId ? (
              <View
                style={[
                  styles.authorBadge,
                  { backgroundColor: colors.primary[500] + '22' },
                ]}
              >
                <Text
                  style={[
                    styles.authorBadgeText,
                    { color: colors.primary[500] },
                  ]}
                >
                  {content('cases.caseAuthorBadge')}
                </Text>
              </View>
            ) : null}
          </View>
          <Text
            style={[styles.commentTime, { color: colors.text.tertiary }]}
            numberOfLines={1}
          >
            {capitalize(comment.author.specialization)}
            {' \u00B7 '}
            {formatDateAndTime(comment.createdAt, 'relativeDate', locale)}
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
          <Ionicons name="checkmark-circle" size={14} color={colors.success} />
          <Text style={[styles.acceptedText, { color: colors.success }]}>
            {content('cases.accepted')}
          </Text>
        </View>
      )}
    </View>
  );
}

export default CommentHeader;
