import React from 'react';
import { Text, View } from 'react-native';
import useSpecialty from '@src/utils/useSpecialty';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ChatEmptyStateProps } from './types';

function ChatEmptyState({ otherUser }: ChatEmptyStateProps) {
  const { specialtyLine } = useSpecialty();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.emptyContainer}>
      <Avatar name={otherUser.name} uri={otherUser.avatar} size="xl" />
      <Text style={[styles.emptyTitle, { color: colors.text.primary }]}>
        {otherUser.name}
      </Text>
      <Text style={[styles.emptySubtitle, { color: colors.text.secondary }]}>
        {specialtyLine(otherUser.specialization, otherUser.hospital)}
      </Text>
      <Text style={[styles.emptyHint, { color: colors.text.tertiary }]}>
        {content('chat.startConversation')}
      </Text>
    </View>
  );
}

export default ChatEmptyState;
