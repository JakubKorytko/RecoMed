import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';
import type { DiscussionAuthorCardProps } from './types';

function DiscussionAuthorCard({
  author,
  createdAt,
}: DiscussionAuthorCardProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, locale } = useContent();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.background.secondary }]}
      onPress={() => router.push(`/physicians/${author.id}`)}
    >
      <Avatar
        name={author.name}
        uri={author.avatar}
        size="lg"
        isOnline={author.isOnline}
        showStatus
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text.primary }]}>
          {author.name}
        </Text>
        <Text style={[styles.role, { color: colors.text.secondary }]}>
          {author.specialization.charAt(0).toUpperCase() +
            author.specialization.slice(1)}{' '}
          • {author.hospital}
        </Text>
        <Text style={[styles.date, { color: colors.text.tertiary }]}>
          {content('discussions.started')}{' '}
          {formatDateAndTime(createdAt, 'date', locale)}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.neutral[500]} />
    </TouchableOpacity>
  );
}

export default DiscussionAuthorCard;
