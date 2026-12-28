import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { BounceIn } from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import openTagSearch from '@src/utils/openTagSearch';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import Avatar from '@components/Avatar';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import {
  getDiscussionParticipantCount,
  getDiscussionReplyCount,
} from '@src/utils/listMetrics';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import { getCategoryColors } from './helpers';
import type { DiscussionCardProps } from './types';

const DiscussionCard = ({ discussion, onPress }: DiscussionCardProps) => {
  const { specialtyLine } = useSpecialty();
  const { colors } = useTheme();
  const router = useAppRouter();
  const { contentGroup, locale } = useContent();

  const categoryColors = getCategoryColors(colors);
  const categoryStyle = categoryColors[discussion.category];
  const categoryLabel = contentGroup('discussions.categories')[
    discussion.category
  ];

  return (
    <Card
      onPress={onPress}
      variant="default"
      style={
        discussion.isPinned
          ? { borderColor: withAlpha(colors.warning, 'strong') }
          : undefined
      }
    >
      <View style={styles.header}>
        <View style={styles.categoryBadge}>
          {discussion.isPinned && (
            <Animated.View
              entering={BounceIn.delay(250).duration(600)}
              style={[
                styles.pinnedBadge,
                { backgroundColor: withAlpha(colors.warning, 'medium') },
              ]}
            >
              <Ionicons name="pin" size={12} color={colors.warning} />
            </Animated.View>
          )}
          <View
            style={[styles.categoryTag, { backgroundColor: categoryStyle.bg }]}
          >
            <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
              {categoryLabel}
            </Text>
          </View>
        </View>
        <Text style={[styles.timestamp, { color: colors.text.tertiary }]}>
          {formatDateAndTime(discussion.createdAt, 'relativeDate', locale)}
        </Text>
      </View>

      <Text
        style={[styles.title, { color: colors.text.primary }]}
        numberOfLines={2}
      >
        {discussion.title}
      </Text>
      <Text
        style={[styles.content, { color: colors.text.secondary }]}
        numberOfLines={3}
      >
        {discussion.content}
      </Text>

      <View style={[styles.authorRow, { borderColor: colors.border.default }]}>
        <Avatar
          name={discussion.author.name}
          uri={discussion.author.avatar}
          size="sm"
          isOnline={discussion.author.isOnline}
          showStatus
        />
        <View style={styles.authorInfo}>
          <Text style={[styles.authorName, { color: colors.text.primary }]}>
            {discussion.author.name}
          </Text>
          <Text style={[styles.authorRole, { color: colors.text.secondary }]}>
            {specialtyLine(
              discussion.author.specialization,
              discussion.author.hospital.split(' ')[0],
            )}
          </Text>
        </View>
      </View>

      <View style={[styles.tags, { marginLeft: -8 }]}>
        {discussion.tags.slice(0, 3).map((tag, index) => (
          <Pressable
            onPress={() => openTagSearch(router, 'community', tag)}
            key={index}
            style={[
              styles.tag,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <Text style={[styles.tagText, { color: colors.primary[400] }]}>
              #{tag}
            </Text>
          </Pressable>
        ))}
        {discussion.tags.length > 3 && (
          <Text style={[styles.moreTagsText, { color: colors.text.tertiary }]}>
            +{discussion.tags.length - 3}
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Ionicons
              name="eye-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {discussion.views}
            </Text>
          </View>
          <View style={styles.stat}>
            <Ionicons
              name="heart-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {discussion.likes}
            </Text>
          </View>
          <View style={styles.stat}>
            <Ionicons
              name="chatbubble-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {getDiscussionReplyCount(discussion)}
            </Text>
          </View>
        </View>

        {discussion.participants.length > 0 && (
          <View style={styles.participants}>
            {discussion.participants.slice(0, 3).map((participant, index) => (
              <View
                key={participant.id}
                style={[
                  styles.participantAvatar,
                  {
                    marginLeft: index > 0 ? -8 : 0,
                    borderColor: colors.background.card,
                  },
                ]}
              >
                <Avatar name={participant.name} size="sm" />
              </View>
            ))}
            {getDiscussionParticipantCount(discussion) > 3 && (
              <View
                style={[
                  styles.participantMore,
                  {
                    marginLeft: -8,
                    backgroundColor: colors.background.tertiary,
                    borderColor: colors.background.card,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.participantMoreText,
                    { color: colors.text.primary },
                  ]}
                >
                  +{getDiscussionParticipantCount(discussion) - 3}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </Card>
  );
};

export default DiscussionCard;
