import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { MeasuredRepliesExpandProvider } from '@src/context/MeasuredRepliesExpandRegistry';
import { useTheme } from '@src/context/ThemeContext';
import styles from '#app/DiscussionDetail/styles';
import type { RepliesSectionProps } from './types';

function RepliesSection({
  threadedReplies,
  discussionId,
  repliesTotalCount,
  renderReply,
}: RepliesSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <MeasuredRepliesExpandProvider key={discussionId}>
      <View style={styles.repliesSection}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('discussions.replies', repliesTotalCount)}
        </Text>
        {threadedReplies.map((reply) => renderReply(reply))}
      </View>
    </MeasuredRepliesExpandProvider>
  );
}

export default RepliesSection;
