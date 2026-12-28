import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { transformTransition } from '@src/theme/animations';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import styles from './styles';
import type { DiscussionAuthorCardProps } from './types';

const ARROW_SHIFT = transformTransition(150);

function DiscussionAuthorCard({
  author,
  createdAt,
}: DiscussionAuthorCardProps) {
  const { specialtyLine } = useSpecialty();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, locale } = useContent();

  return (
    <Interactive
      style={[styles.card, { backgroundColor: colors.background.secondary }]}
      hoverStyle={{ backgroundColor: colors.background.tertiary }}
      onPress={() => router.push(`/physicians/${author.id}`)}
    >
      {({ hovered }) => (
        <>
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
              {specialtyLine(author.specialization, author.hospital)}
            </Text>
            <Text style={[styles.date, { color: colors.text.tertiary }]}>
              {content('discussions.started')}{' '}
              {formatDateAndTime(createdAt, 'date', locale)}
            </Text>
          </View>
          <Animated.View
            style={[
              ARROW_SHIFT,
              { transform: [{ translateX: hovered ? 4 : 0 }] },
            ]}
          >
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.neutral[500]}
            />
          </Animated.View>
        </>
      )}
    </Interactive>
  );
}

export default DiscussionAuthorCard;
