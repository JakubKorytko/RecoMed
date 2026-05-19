import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from '#app/DiscussionDetail/styles';
import type { RepliesSectionProps } from './types';

function RepliesSection({
  threadedReplies,
  repliesTotalCount,
  renderReply,
}: RepliesSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.repliesSection}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('discussions.replies', repliesTotalCount)}
      </Text>
      {threadedReplies.map((reply) => renderReply(reply))}
    </View>
  );
}

export default RepliesSection;
