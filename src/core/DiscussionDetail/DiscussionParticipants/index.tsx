import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type Participant = {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
};

type DiscussionParticipantsProps = {
  participants: Participant[];
};

function DiscussionParticipants({ participants }: DiscussionParticipantsProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  if (participants.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {content('discussions.participating', participants.length)}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {participants.map((participant) => (
          <TouchableOpacity
            key={participant.id}
            style={styles.item}
            onPress={() => router.push(`/physician/${participant.id}`)}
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
