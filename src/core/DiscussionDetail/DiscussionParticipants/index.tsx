import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { DiscussionParticipantsProps } from './types';

function DiscussionParticipants({ participants }: DiscussionParticipantsProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  if (participants.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.tertiary }]}>
        {content('discussions.participating', participants.length)}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        scrollBarPadding={16}
        contentContainerStyle={styles.scroll}
      >
        {participants.map((participant) => (
          <TouchableOpacity
            key={participant.id}
            style={styles.item}
            onPress={() => router.push(`/physicians/${participant.id}`)}
          >
            <Avatar
              name={participant.name}
              uri={participant.avatar}
              size="md"
              isOnline={participant.isOnline}
              showStatus
            />
            <Text
              style={[styles.name, { color: colors.text.secondary }]}
              numberOfLines={1}
            >
              {participant.name.split(' ')[1]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default DiscussionParticipants;
