import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { BounceIn } from 'react-native-reanimated';
import Avatar from '@components/Avatar';
import { useAppRouter } from '@navigation';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import META_SEPARATOR from '@src/constants/separators';
import styles from './styles';
import type { APITypes } from '@api';

type CommentHeaderProps = {
  comment: APITypes.Cases.CaseComment;
  caseAuthorId: number;
};

function CommentHeader({ comment, caseAuthorId }: CommentHeaderProps) {
  const { specialtyLine } = useSpecialty();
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
                  { backgroundColor: withAlpha(colors.primary[500], 'medium') },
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
            {specialtyLine(
              comment.author.specialization,
              formatDateAndTime(comment.createdAt, 'relativeDate', locale),
              META_SEPARATOR,
            )}
          </Text>
        </View>
      </TouchableOpacity>
      {comment.isAcceptedAnswer && (
        <Animated.View
          entering={BounceIn.duration(500)}
          style={[
            styles.acceptedBadge,
            { backgroundColor: withAlpha(colors.success, 'soft') },
          ]}
        >
          <Ionicons name="checkmark-circle" size={14} color={colors.success} />
          <Text style={[styles.acceptedText, { color: colors.success }]}>
            {content('cases.accepted')}
          </Text>
        </Animated.View>
      )}
    </View>
  );
}

export default CommentHeader;
