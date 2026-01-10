import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';

type DiscussionAuthorCardProps = {
  author: {
    id: string;
    name: string;
    avatar: string;
    specialization: string;
    hospital: string;
    isOnline: boolean;
  };
  createdAt: string;
};

function DiscussionAuthorCard({
  author,
  createdAt,
}: DiscussionAuthorCardProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, locale } = useContent();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.background.secondary }]}
      onPress={() => router.push(`/physician/${author.id}`)}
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
